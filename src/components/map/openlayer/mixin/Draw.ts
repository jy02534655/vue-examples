import { Component, Vue, Prop, Emit } from 'vue-property-decorator';
import { Control } from "ol/control";
import { Draw } from 'ol/interaction';
import { unByKey } from "ol/Observable";
import { getArea, getLength } from "ol/sphere";
import { lineString as turfLineString, length as turfLength } from '@turf/turf'
import { cloneDeep, defaultsDeep, assign, isEmpty, chunk } from "lodash";
@Component({
})
export class mixinDraw extends Vue {
    // 绘制结束抛出事件
    @Emit("drawend") drawend() { }
    // 可用绘制组件组
    @Prop()
    readonly drawList!: any;

    // 绘制组件组配置
    @Prop()
    readonly drawControls!: Object;
    // 默认配置
    defaultDrawControls: any = {
        // 绘制开始提示语
        helpMsg: '单击此处开始绘图',
        // 绘制线配置
        line: {
            // 绘制类型
            // 可用绘制类型如下
            // 请勿随意更改
            // https://openlayers.org/en/latest/apidoc/module-ol_geom_GeometryType.html
            type: 'LineString',
            // 绘制提示语
            helpMsg: '单击此处可继续绘制线条',
            // 控件按钮
            btn: {
                // 提示文案
                title: '绘制线',
                // 按钮样式
                className: "ico ico-line"
            }
        },
        // 绘制多边形配置
        polygon: {
            type: 'Polygon',
            helpMsg: '单击此处可继续绘制多边形',
            btn: {
                title: '绘制多边形',
                className: "ico ico-polygon"
            }
        },
        // 绘制圆配置
        circle: {
            type: 'Circle',
            helpMsg: '单击此处可继续绘制圆',
            btn: {
                title: '绘制圆',
                className: "ico ico-circle"
            }
        },
        // 清除功能
        clear: {
            btn: {
                title: '清除',
                className: "ico ico-clear"
            }
        }
    }
    // 最终配置
    get finalDrawControls() {
        return defaultsDeep(this.drawControls, this.defaultDrawControls);
    }

    // 添加扩展组件组
    addControls() {
        const me = this as any,
            // 获取可用绘制组件组
            list = me.drawList;
        if (!isEmpty(list)) {
            const me = this as any,
                // 绘制组件组配置
                drawControls = me.finalDrawControls,
                // 创建按钮容器
                element = document.createElement("div");
            // 设值容器样式
            element.className = `ol-control ol-control-draw`;
            list.forEach((item: any) => {
                const data = drawControls[item], // 创建按钮
                    button = document.createElement("button");
                // 设值按钮相关属性
                assign(button, data.btn);
                // 监听并触发按钮点击事件
                button.addEventListener("click", () => {
                    const type = data.type;
                    if (type) {
                        // 画布类型发生变化才创建画布
                        if (me.drawType != item) {
                            me.addDraw(data.type);
                            // 标识当前画布类型
                            me.drawType = item;
                        }
                    } else {
                        // 清除绘制数据
                        me.clearDraw();
                    }
                });
                // 设置容器样式
                // 将按钮添加到容器中
                element.appendChild(button);
            })
            // 创建一个组件对象，并将容器添加进去
            const control = new Control({ element: element });
            // 向地图中添加组件
            me.getMap().addControl(control);
            // 禁用鼠标双击缩放
            me.changeInteractionActive('doubleClickZoom')
        }
    }

    // 画布浮动点类型
    // 根据这个来清除浮动点
    drawOverlayType: string = 'drawOverlay';

    // 画布图层配置
    @Prop()
    readonly drawLayer!: Object;
    // 默认配置
    defaultsDrawLayer: Object = {
        style: {
            fill: {
                color: "rgba(255, 255, 255, 0.5)"
            },
            stroke: {
                color: "blue",
                width: 1
            }
        }
    };
    // 最终配置
    get finalDrawLayer() {
        return defaultsDeep(this.drawLayer, this.defaultsDrawLayer);
    }

    // 画布配置
    @Prop()
    readonly drawConfig!: Object;
    // 默认配置
    defaultsDrawdrawConfig: Object = {
        style: {
            fill: {
                color: "rgba(255, 255, 255, 0.2)"
            },
            stroke: {
                color: "rgba(0, 0, 0, 0.5)",
                lineDash: [10, 10],
                width: 2
            },
            image: {
                radius: 5,
                stroke: {
                    color: "rgba(0, 0, 0, 0.7)"
                },
                fill: {
                    color: "rgba(255, 255, 255, 0.2)"
                }
            }
        }
    };
    // 最终配置
    get finalDrawdrawConfig() {
        return defaultsDeep(this.drawConfig, this.defaultsDrawdrawConfig);
    }

    // 当前画布对象
    draw: any;
    // 当前画布类型
    drawType!: string;
    // 当前绘制点位对象
    drawGeom: any;

    // 获取当前画布对象
    getDraw() {
        return this.draw;
    }

    /**
     * 添加画布
     *
     * @param {*} [type="LineString"] 画布类型
     *  LineString 线 Polygon 多边形
     * @return {*}
     * @memberof mixinDraw
     */
    addDraw(type: any = "LineString"): any {
        const me = this as any,
            map = me.getMap(),
            // 添加一个画布图层，用于保存绘制结果集
            // 绘制点线样式由此图层决定
            layer = me.addLayer({
                name: 'drawLayer',
                ...me.finalDrawLayer
            }), params = cloneDeep(me.finalDrawdrawConfig);
        // 如果之前有进行绘制，结束绘制
        me.endDraw();
        // 数据源和画布图层数据源一致
        // 这样画布画的线才能保存
        // 保存的画布线样式由这个图层决定
        params.source = layer.getSource();
        // 绘制类型
        params.type = type;
        // 样式
        params.style = me.getStyle(params.style);
        // 创建画布对象
        const draw = new Draw(params);
        // 把画布添加到地图中
        map.addInteraction(draw);

        // 创建面积/距离提示
        me.createMeasureTooltip();
        // 创建绘制提示
        me.createHelpTooltip();

        // 保存当前画布对象
        me.draw = draw;

        // 监听鼠标移动到点事件
        // 用于处理消息提示
        map.on("pointermove", me.pointerMoveHandler);

        // 监听鼠标移动到视图外事件
        map.getViewport().addEventListener("mouseout", me.onDrawMouseout);

        // 监听开始绘制事件
        draw.on("drawstart", function (evt: any) {
            // 监听点位绘制事件，动态设值提示语
            me.listener = evt.feature
                .getGeometry()
                .on("change", function (evt: any) {
                    me.drawGeom = evt.target;
                    const { html,
                        position } = me.getDrawInfo();
                    // 设值度量提示组件提示语
                    me.setOverlayElementHtml('measureTooltip', html)
                    // 设置度量提示位置
                    me.getOverlayByName('measureTooltip').setPosition(position);
                });
        });

        // 监听绘制结束事件
        draw.on("drawend", function () {
            const { html,
                position } = me.getDrawInfo();
            // 显示一个提示组件
            me.createTooltip({
                position: position,
                positioning: "bottom-center",
                offset: [0, -7]
            }, {
                overlayType: 'drawOverlay'
            }, {
                innerHTML: html,
                className: 'ol-tooltip ol-tooltip-static'
            })
            // 绘制结束抛出点选点位集合
            me.drawend(me.drawType, chunk(me.drawGeom.flatCoordinates, 2));
            // 结束绘制
            me.endDraw();
        });
    }

    /**
     * 结束绘制并清除画布
     *
     * @memberof mixinDraw
     */
    clearDraw() {
        const me = this as any,
            layer = me.getLayer('drawLayer');
        if (layer) {
            // 清除画布线
            layer.getSource().clear();
            // 清除相关覆盖物
            me.removeOverlay({ overlayType: me.drawOverlayType })
            // 结束绘制
            me.endDraw();
        }
    }

    /**
     * 结束绘制
     *
     * @memberof mixinDraw
     */
    endDraw() {
        const me = this as any,
            // 获取当前画布对象，如果已经存在则移除掉
            draw = me.getDraw();
        if (draw) {
            const map = me.getMap();
            // 移除监听事件
            unByKey(me.listener);
            // 移除监听鼠标移动到点事件
            map.un("pointermove", me.pointerMoveHandler);
            // 移除监听鼠标移动到视图外事件
            map.getViewport().removeEventListener("mouseout", me.onDrawMouseout);
            // 移除画布
            map.removeInteraction(draw);
            // 移除相关覆盖物
            me.removeOverlayByName('helpTooltip');
            me.removeOverlayByName('measureTooltip');

            // 重置画布类型
            me.drawType = null;
            // 清除绘图对象
            me.draw = null;
            // 清除标点集合
            me.drawGeom = null;
            // console.log('endDraw');
        }
    }

    /**
     * 获取当前绘制数据
     *
     * @return {*}
     * @memberof mixinDraw
     */
    getDrawInfo(): any {
        const me = this as any, { drawGeom: geom, drawType } = me;
        let html, position;
        switch (drawType) {
            case "polygon":
                // 如果正在绘制多边形
                // 计算面积
                html = me.formatArea(geom);
                // 获取度量提示位置
                position = geom.getInteriorPoint().getCoordinates();
                break;
            case "line":
                // 如果正在绘制线
                // 计算距离
                html = me.formatLength(geom);
                // 获取度量提示位置
                position = geom.getLastCoordinate();
                break;
            case "circle":
                // 如果正在绘制圆
                // 计算面积
                html = me.formatCircle(geom);
                // 获取度量提示位置
                position = geom.getFirstCoordinate();
                break;
            default:
                break;
        }
        return {
            html,
            position
        }
    }

    /**
     * 计算距离
     * @param {LineString} geom The line.
     * @return {string} The formatted length.
     */
    formatLength(geom: any): string {
        const me = this as any,
            // 计算距离
            length = getLength(geom, { projection: me.projection });
        // me.distance(geom.flatCoordinates)
        // console.log('openlayer计算距离', length);
        let output;
        // 转换单位
        if (length > 100) {
            output = Math.round((length / 1000) * 100) / 100 + " " + "km";
        } else {
            output = Math.round(length * 100) / 100 + " " + "m";
        }
        return output;
    }

    /**
     * 计算圆面积
     *
     * @param {*} geom
     * @return {*}
     * @memberof mixinDraw
     */
    formatCircle(geom: any): any {
        // 根据起点和终点计算圆面积
        const data: any = turfLineString(chunk(geom.flatCoordinates, 2)),
            area = (Math.PI * Math.pow(turfLength(data), 2)).toFixed(2);
        return area + "m<sup>2</sup>";
    }

    /**
     * 计算面积
     * @param {Polygon} geom The polygon.
     * @return {string} Formatted area.
     */
    formatArea(geom: any): string {
        const me = this as any,
            // 计算面积
            area = getArea(geom, { projection: me.projection });
        let output;
        // 转换单位
        if (area > 10000) {
            output =
                Math.round((area / 1000000) * 100) / 100 +
                " " +
                "km<sup>2</sup>";
        } else {
            output = Math.round(area * 100) / 100 + " " + "m<sup>2</sup>";
        }
        return output;
    }

    /**
     * 监听鼠标移动到点事件
     *
     * @param {*} evt 事件对象
     * @return {*}
     * @memberof mixinDraw
     */
    pointerMoveHandler(evt: any): any {
        // 如果正在绘制，终止
        if (evt.dragging) {
            return;
        }
        const me: any = this,
            { finalDrawControls: options, drawType } = me;
        // 绘制开始提示语
        let helpMsg: string = options.helpMsg;
        // 如果正在绘制中
        if (me.geom) {
            // 获取对应提示语
            helpMsg = options[drawType].helpMsg;
        }
        // 设置帮助提示语
        me.setOverlayElementHtml('helpTooltip', helpMsg)
        // 设值提示组件位置
        me.getOverlayByName("helpTooltip").setPosition(evt.coordinate);
        // 提示组件取消隐藏状态
        me.removeOverlayElementClass('helpTooltip', "hidden");
    }

    /**
     *鼠标移动到视图外
     *
     * @memberof mixinDraw
     */
    onDrawMouseout() {
        const me = this as any;
        // console.log("onDrawMouseout");
        me.addOverlayElementClass("helpTooltip", "hidden");
    }

    /**
     * 创建一个新的帮助提示
     */
    createHelpTooltip() {
        this.createTooltip({
            offset: [15, 0],
            positioning: "center-left"
        }, {
            overlayName: "helpTooltip",
            overlayType: this.drawOverlayType
        }, {
            className: 'hidden'
        });
    }

    // 度量提示
    measureTooltip: any;
    /**
     * 创建一个新的度量提示
     */
    createMeasureTooltip() {
        this.createTooltip({
            positioning: "bottom-center",
            offset: [0, -15]
        }, {
            overlayName: 'measureTooltip',
            overlayType: this.drawOverlayType
        });
    }

    /**
     * 创建一个提示覆盖物
     *
     * @param {*} options 覆盖物配置
     * https://openlayers.org/en/latest/apidoc/module-ol_Overlay-Overlay.html
     * @param {*} data 额外数据
     * @param {*} [elementOptions={}] 覆盖物内置div元素配置
     * @memberof mixinDraw
     */
    createTooltip(options: any, data: any, elementOptions: any = {}) {
        const me = this as any,
            // 创建一个容器
            element = document.createElement("div");
        assign(element, elementOptions);
        options.element = element;
        // 创建一个提示对象
        const overlay = me.createOverlay(options, data);
        me.addOverlay(overlay);
    }
}
