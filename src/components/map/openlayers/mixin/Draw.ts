import { Component, Vue, Prop, Emit } from 'vue-property-decorator';
import { Control } from "ol/control";
import Draw from "ol/interaction/Draw";
import Overlay from "ol/Overlay";
import { unByKey } from "ol/Observable";
import { getArea, getLength } from "ol/sphere";

import { defaults, assign, isEmpty, chunk } from "lodash";
@Component({
})
export class mixinDraw extends Vue {
    // 绘制结束抛出事件
    @Emit("drawend") drawend() { }
    // 可用绘制组件组
    @Prop({
        default: function () {
            return []
        }
    })
    readonly drawList!: any;

    // 绘制组件组配置
    @Prop()
    readonly drawControls!: Object;
    // 默认配置
    defaultDrawControls: any = {
        // 绘制开始提示语
        helpMsg: '单击此处开始绘图',
        line: {
            type: 'LineString',
            // 绘制提示语
            helpMsg: '单击此处可继续绘制线条',
            btn: {
                title: '绘制线',
                className: "ico ico-line"
            }
        },
        polygon: {
            type: 'Polygon',
            helpMsg: '单击此处可继续绘制多边形',
            btn: {
                title: '绘制多边形',
                className: "ico ico-polygon"
            }
        },
        clear: {
            btn: {
                title: '清除',
                className: "ico ico-clear"
            }
        }
    }
    // 最终配置
    get finalDrawControls() {
        return defaults(this.drawControls, this.defaultDrawControls);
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
                            // 标识当前画布类型
                            me.drawType = item;
                            me.addDraw(data.type);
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
        }
    }
    // 画布浮动点样式名称
    // 根据这个来清除浮动点
    drawOverlayClassName: string = 'draw-overlay';
    // 清除画布
    clearDraw() {
        const me = this as any,
            // 获取地图对象
            map = me.getMap(),
            // 画布浮动点样式名称
            drawOverlayClassName = me.drawOverlayClassName,
            // 当前地图浮动点集合
            list = map.getOverlays().getArray(),
            // 集合长度
            length = list.length - 1;
        // 清除画布线
        me.getLayer('drawLayer').getSource().clear();
        // 遍历删除浮动点
        // 倒叙辩论避免删除后出现bug
        for (let i = length; i >= 0; i--) {
            const item = list[i];
            // 根据浮动点样式名称来清除浮动点
            if (drawOverlayClassName == item.options.className) {
                map.removeOverlay(item)
            }
        }
        me.endDraw();
    }


    // 画布图层式配置
    @Prop()
    readonly drawLayer!: Object;
    // 默认配置
    defaultsDrawLayer: Object = {
        style: {
            stroke: {
                color: "blue",
                width: 1
            }
        }
    };
    // 最终配置
    get finalDrawLayer() {
        return defaults(this.drawLayer, this.defaultsDrawLayer);
    }

    // 画布样式配置
    @Prop()
    readonly drawStyle!: Object;
    // 默认配置
    defaultsDrawStyle: Object = {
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
    };
    // 最终配置
    get finalDrawStyle() {
        return defaults(this.drawStyle, this.defaultsDrawStyle);
    }

    // 当前画布对象
    draw: any;
    // 当前画布类型
    drawType!: string;
    // 绘图点对象
    sketch: any;
    // 当前绘制点位对象
    geom: any;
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
        const me = this as any, map = me.getMap();
        // 如果之前有进行绘制，结束绘制
        me.endDraw();
        // 添加一个画布图层，用于保存绘制结果集
        // 绘制点线样式由此图层决定
        let layer = me.getLayer('drawLayer');
        if (!layer) {
            layer = me.createLayer({
                name: 'drawLayer',
                ...me.finalDrawLayer
            }).layer;
            map.addLayer(layer);
        }
        // 创建画布对象
        const draw = new Draw({
            // 数据源和画布图层数据源一致
            // 这样画布画的线才能保存
            // 保存的画布线样式由这个图层决定
            source: layer.getSource(),
            type: type,
            style: me.getStyle(me.finalDrawStyle)
        });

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
        map.getViewport().addEventListener("mouseout", function () {
            // 通过css隐藏提示
            me.addTooltipElementClass("helpTooltip", "hidden");
        });

        // 监听开始绘制事件
        draw.on("drawstart", function (evt: any) {
            // 获取绘图对象
            me.sketch = evt.feature;
            // 获取当前位置
            let tooltipCoord: any = evt.coordinate;
            // 监听点位绘制事件，动态设值提示语
            me.listener = me.sketch
                .getGeometry()
                .on("change", function (evt: any) {
                    const geom = evt.target, type = me.drawType;
                    let output;
                    if (type == "polygon") {
                        // 如果正在绘制多边形
                        // 计算面积
                        output = me.formatArea(geom);
                        // 获取度量提示位置
                        tooltipCoord = geom.getInteriorPoint().getCoordinates();
                    } else if (type == "line") {
                        // 如果正在绘制线
                        // 计算距离
                        output = me.formatLength(geom);
                        // 获取度量提示位置
                        tooltipCoord = geom.getLastCoordinate();
                    }
                    me.geom = geom;
                    // 设值度量提示组件提示语
                    me.setTooltipElementHtml('measureTooltip', output)
                    // 设置度量提示位置
                    me.measureTooltip.setPosition(tooltipCoord);
                });
        });

        // 监听绘制结束事件
        draw.on("drawend", function () {
            // 将提示组件固定
            me.setTooltipElementClass('measureTooltip', "ol-tooltip ol-tooltip-static")
            // 设置提示组件偏移坐标
            me.measureTooltip.setOffset([0, -7]);
            // 结束绘制
            me.endDraw();
            // 绘制结束抛出点选点位集合
            me.drawend(chunk(me.geom.flatCoordinates, 2));
        });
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
            // 移除画布
            map.removeInteraction(draw);
            // 移除提示组件
            me.removeTooltip('helpTooltip');
            // 重置画布类型
            me.drawType = null;
            // 清除绘图对象
            me.draw = null;
            // 清除
            me.sketch = null;
            // console.log('endDraw');
        }
    }
    /**
     * 计算距离
     * @param {LineString} line The line.
     * @return {string} The formatted length.
     */
    formatLength(line: any): string {
        // console.log(line);
        const me = this as any,
            // 计算距离
            length = getLength(line, { projection: me.projection });
        var output;
        // 转换单位
        if (length > 100) {
            output = Math.round((length / 1000) * 100) / 100 + " " + "km";
        } else {
            output = Math.round(length * 100) / 100 + " " + "m";
        }
        return output;
    }

    /**
     * 计算面积
     * @param {Polygon} polygon The polygon.
     * @return {string} Formatted area.
     */
    formatArea(polygon: any): string {
        const me = this as any,
            // 计算面积
            area = getArea(polygon, { projection: me.projection });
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
            { sketch, finalDrawControls: options, drawType } = me;
        // 绘制开始提示语
        let helpMsg: string = options.helpMsg;
        // 如果正在绘制中
        if (sketch) {
            // 获取对应提示语
            helpMsg = options[drawType].helpMsg;
        }
        // 设置帮助提示语
        me.setTooltipElementHtml('helpTooltip', helpMsg)
        // 设值提示组件位置
        me.helpTooltip.setPosition(evt.coordinate);
        // 提示组件取消隐藏状态
        me.removeTooltipElementClass('helpTooltip', "hidden");
    }


    // 帮助提示dom
    helpTooltip: any;
    /**
     * 创建一个新的帮助提示
     */
    createHelpTooltip() {
        // 创建前移除已有的帮助提示组件
        this.removeTooltip("helpTooltip")
        this.createTooltip({
            tipName: "helpTooltip",
            cls: "hidden"
        });
    }

    // 度量提示
    measureTooltip: any;
    /**
     * 创建一个新的度量提示
     */
    createMeasureTooltip() {
        this.createTooltip({
            tipName: "measureTooltip",
            positioning: "bottom-center",
            offset: [0, -15]
        });
    }
    /**
     * 创建一个提示组件
     *
     * @param {*} [{
     *         tipName, 组件名称
     *         cls, 组件样式
     *         offset = [15, 0], 组件偏移度
     *         positioning = "center-left" 组件定位
     *     }={}]
     * @memberof mixinDraw
     */
    createTooltip({
        tipName,
        cls = "",
        offset = [15, 0],
        positioning = "center-left"
    }: any = {}) {
        const me = this as any,
            // 创建一个容器
            element = document.createElement("div");
        // 设值样式
        element.className = `ol-tooltip ${cls}`;
        // 创建一个提示对象
        const tooltip = new Overlay({
            element: element,
            offset: offset,
            positioning: positioning,
            className: me.drawOverlayClassName
        });
        // 保存组件
        me[tipName] = tooltip;
        // 向地图中添加组件
        me.getMap().addOverlay(tooltip);

    }

    /**
     * 移除指定提示组件
     *
     * @param {string} name 组件名称
     * @memberof mixinDraw
     */
    removeTooltip(name: string) {
        const me = this as any, tip = me[name];
        if (tip) {
            // 如果组件存在，则移除
            me.getMap().removeOverlay(tip);
            // 设置为空
            me[name] = null;
        }
    }
    /**
     * 提示组件移除指定样式
     *
     * @param {string} name 组件名称
     * @param {string} cls 待移除样式
     * @memberof mixinDraw
     */
    removeTooltipElementClass(name: string, cls: string) {
        this.changeTooltipElementClass(name, cls);
    }
    /**
     * 提示组件新增指定样式
     *
     * @param {string} name 组件名称
     * @param {string} cls 待添加样式
     * @memberof mixinDraw
     */
    addTooltipElementClass(name: string, cls: string) {
        this.changeTooltipElementClass(name, cls, true);
    }
    /**
     * 提示组件新增/移除指定样式
     *
     * @param {string} name 组件名称
     * @param {string} cls 待处理样式
     * @param {boolean} [isAdd=false] 是否新增
     * @memberof mixinDraw
     */
    changeTooltipElementClass(name: string, cls: string, isAdd: boolean = false): any {
        const me = this as any, tip = me[name];
        if (tip) {
            // 找到组件已有样式
            const classList = tip.element.firstChild.classList
            if (isAdd) {
                // 添加样式
                classList.add(cls);
            } else {
                // 移除样式
                classList.remove(cls);
            }
        }
    }
    /**
     * 提示组件设置样式
     *
     * @param {string} name 组件名称
     * @param {*} className 样式名称
     * @memberof mixinDraw
     */
    setTooltipElementClass(name: string, className: any) {
        this.setTooltipElement(name, { className })
    }
    /**
     * 提示组件设置html
     *
     * @param {string} name 组件名称
     * @param {*} innerHTML 指定html
     * @memberof mixinDraw
     */
    setTooltipElementHtml(name: string, innerHTML: any) {
        this.setTooltipElement(name, { innerHTML })
    }
    /**
     * 提示组件设置树形
     *
     * @param {string} name 组件名称
     * @param {*} data 属性配置
     * @memberof mixinDraw
     */
    setTooltipElement(name: string, data: any) {
        const me = this as any, tip = me[name];
        if (tip) {
            assign(tip.element.firstChild, data);
        }
    }
}
