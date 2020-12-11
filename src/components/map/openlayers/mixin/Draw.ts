import { Component, Vue, Prop } from 'vue-property-decorator';
import { Control } from "ol/control";
import Draw from "ol/interaction/Draw";
import { LineString, Polygon } from "ol/geom";
import Overlay from "ol/Overlay";
import { unByKey } from "ol/Observable";
import { getArea, getLength } from "ol/sphere";

import VectorLayer from "ol/layer/Vector";

import { defaults, assign, isEmpty } from "lodash";
@Component({
})
export class mixinDraw extends Vue {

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
        line: {
            type: 'LineString',
            btn: {
                title: '绘制线',
                className: "ico ico-line"
            }
        },
        polygon: {
            type: 'Polygon',
            btn: {
                title: '绘制多边形',
                className: "ico ico-polygon"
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
                    me.addDraw(data.type);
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
    drawLayer: any;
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
        const me = this as any;
        // 如果当前画布类型与目标画布类型一致,直接中断
        if (me.drawType == type) {
            return;
        }
        // 如果之前有进行绘制，结束绘制
        me.endDraw();
        // 标识当前画布类型
        me.drawType = type;
        // 获取地图对象
        const map = me.getMap(),
            // 获取当前图层组
            layers = map.getLayers().getArray(),
            // 创建画布对象
            draw = new Draw({
                // 将数据源设值为第一个图层的数据源
                // 这样画布画的线才能保存
                // 保存的画布线样式由这个图层决定
                source: layers[0].getSource(),
                type: type,
                style: me.getStyle(me.finalDrawStyle)
            });
        // 把画布添加到地图中
        map.addInteraction(draw);

        me.createMeasureTooltip();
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

        let listener: any;
        const measureTooltip = me.measureTooltip;
        // 监听开始绘制事件
        draw.on("drawstart", function (evt: any) {
            // set sketch
            me.sketch = evt.feature;

            let tooltipCoord: any = evt.coordinate;
            console.log("drawstart")
            listener = me.sketch
                .getGeometry()
                .on("change", function (evt: any) {
                    const geom = evt.target;
                    let output;
                    if (geom instanceof Polygon) {
                        output = me.formatArea(geom);
                        tooltipCoord = geom.getInteriorPoint().getCoordinates();
                    } else if (geom instanceof LineString) {
                        output = me.formatLength(geom);
                        tooltipCoord = geom.getLastCoordinate();
                    }
                    me.setTooltipElementHtml('measureTooltip', output)
                    measureTooltip.setPosition(tooltipCoord);
                });
        });

        // 监听绘制结束事件
        draw.on("drawend", function () {
            console.log("drawend")
            me.setTooltipElementClass('measureTooltip', "ol-tooltip ol-tooltip-static")
            measureTooltip.setOffset([0, -7]);
            // unset sketch
            me.sketch = null;
            unByKey(listener);
            me.endDraw();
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
            const map = me.getMap()
            // 移除监听鼠标移动到点事件
            map.un("pointermove", me.pointerMoveHandler);
            // 移除画布
            map.removeInteraction(draw);
            // 移除提升组件
            me.removeTooltip('helpTooltip');
            // 重置画布类型
            me.drawType = "";
        }
    }
    /**
     * Format length output.
     * @param {LineString} line The line.
     * @return {string} The formatted length.
     */
    formatLength(line: any) {
        // console.log(line);
        const me = this as any;
        var length = getLength(line, { projection: me.projection });
        var output;
        if (length > 100) {
            output = Math.round((length / 1000) * 100) / 100 + " " + "km";
        } else {
            output = Math.round(length * 100) / 100 + " " + "m";
        }
        return output;
    }

    /**
     * Format area output.
     * @param {Polygon} polygon The polygon.
     * @return {string} Formatted area.
     */
    formatArea(polygon: any) {
        const me = this as any;
        var area = getArea(polygon, { projection: me.projection });
        var output;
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

    continuePolygonMsg: string = "单击此处可继续绘制多边形";
    continueLineMsg: string = "单击此处可继续绘制线条";
    pointerMoveHandler(evt: any) {
        if (evt.dragging) {
            return;
        }
        /** @type {string} */
        var helpMsg = "单击此处开始绘图";
        const me = this as any,
            sketch = me.sketch;
        if (sketch) {
            var geom = sketch.getGeometry();
            if (geom instanceof Polygon) {
                helpMsg = me.continuePolygonMsg;
            } else if (geom instanceof LineString) {
                helpMsg = me.continueLineMsg;
            }
        }

        me.setTooltipElementHtml('helpTooltip', helpMsg)
        me.helpTooltip.setPosition(evt.coordinate);
        me.removeTooltipElementClass('helpTooltip', "hidden");
    }


    // 帮助提示dom
    helpTooltip: any;
    /**
     * 创建一个新的帮助提示
     */
    createHelpTooltip() {
        this.removeTooltip("helpTooltip")
        this.createTooltip({
            tipName: "helpTooltip",
            cls: "hidden"
        });
    }

    // 测量提示
    measureTooltip: any;
    /**
     * 创建一个新的测量提示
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
     *         tipName,
     *         cls,
     *         positioning = "center-left"
     *     }={}]
     * @memberof mixinDraw
     */
    createTooltip({
        tipName,
        cls = "",
        offset = [15, 0],
        positioning = "center-left"
    }: any = {}) {
        const me = this as any;
        const element = document.createElement("div");
        element.className = `ol-tooltip ${cls}`;
        const tooltip = new Overlay({
            element: element,
            offset: offset,
            positioning: positioning
        });
        me[tipName] = tooltip;
        me.getMap().addOverlay(tooltip);
    }

    /**
     * 移除指定提示组件
     *
     * @param {string} name
     * @memberof mixinDraw
     */
    removeTooltip(name: string) {
        const me = this as any, tip = me[name];
        if (tip) {
            me.getMap().removeOverlay(tip);
            me[name] = null;
        }
    }

    removeTooltipElementClass(name: string, cls: string) {
        this.changeTooltipElementClass(name, cls);
    }
    addTooltipElementClass(name: string, cls: string) {
        this.changeTooltipElementClass(name, cls, true);
    }
    changeTooltipElementClass(name: string, cls: string, isAdd = false) {
        const me = this as any, tip = me[name];
        if (tip) {
            const classList = tip.element.firstChild.classList
            if (isAdd) {
                classList.add(cls);
            } else {
                classList.remove(cls);
            }
        }
    }
    setTooltipElementClass(name: string, className: any) {
        this.setTooltipElement(name, { className })
    }
    setTooltipElementHtml(name: string, innerHTML: any) {
        this.setTooltipElement(name, { innerHTML })
    }
    setTooltipElement(name: string, data: any) {
        const me = this as any, tip = me[name];
        if (tip) {
            assign(tip.element.firstChild, data);
        }
    }

}
