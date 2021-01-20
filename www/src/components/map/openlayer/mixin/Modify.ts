import { Component, Vue, Watch, Prop } from 'vue-property-decorator';
import { isEmpty, set, defaultsDeep, cloneDeep, toFinite } from "lodash";
import { bearingToAzimuth } from "@turf/turf";
import { getDataByConfig } from "@/components/util";
@Component({
})
export class mixinModify extends Vue {
    // 安全射界中心点
    @Prop()
    modifyCenter!: any;

    // 安全区与禁射区数据
    @Prop()
    modifyData!: any;
    // 综合数据
    get modifyBigData() {
        return { list: this.modifyData, center: this.modifyCenter }
    }
    // 监听数据
    @Watch("modifyBigData", { immediate: true })
    updatedModifyBigData({ list, center }: any) {
        const me = this as any;
        if (!isEmpty(list) && !isEmpty(center)) {
            // 清除旧数据
            me.nextTickLoad(me.clearModify);
            // 创建图层并绘制安全射界
            me.nextTickLoad(me.addModifyLayer, center);
            // 创建图层并绘制安全/禁射区域
            me.nextTickLoad(me.addModifyArea, { list, center });
        }
    }

    // 安全射界绘制配置
    @Prop()
    readonly modify!: Object;
    // 默认配置
    defaultModify: any = {
        // 图层名称
        name: "modifyLayer",
        // 画圆间隔(米)
        interval: 1000,
        // 圆样式配置
        circle: {
            // 线
            line: {
                stroke: {
                    color: "red",
                    // 虚线
                    lineDash: [3, 3],
                    width: 0.8
                }
            },
            // 文字
            label: {
                text: {
                    fill: {
                        color: "blue"
                    },
                    offsetX: 15,
                    offsetY: -10
                }
            }
        },
        // 辐样式射线
        line: {
            // 线
            line: {
                stroke: {
                    color: "red",
                    // 虚线
                    lineDash: [3, 3],
                    width: 0.8
                }
            },
            // 文字
            label: {
                text: {
                    fill: {
                        color: "blue"
                    }
                }
            }
        }
    }
    // 最终配置
    get finalModify() {
        return defaultsDeep(this.modify, this.defaultModify);
    }

    /**
     * 以中心点绘制安全射界
     *
     * @param {*} center 中心点
     * @memberof mixinModify
     */
    addModifyLayer(center: any) {
        const me = this as any, { name, interval, circle, line, ...params } = me.finalModify;
        // 添加图层
        me.addLayer({
            name, ...params
        });
        // 画圆
        me.addModifyCircle({ name, center, interval }, circle);
        // 画辐射线
        me.addModifyLine({ name, center, interval }, line);
    }

    /**
     * 绘制安全射界范围
     *
     * @param {*} {
     * name 图层名称,
     * center 中心点,
     * interval 绘制间隔（米）
     * }
     * @param {*} {
     * line 线样式,
     * label 文字样式,
     * }
     * @memberof mixinModify
     */
    addModifyCircle({ name, center, interval }: any, { line, label }: any) {
        const me = this as any;
        // 根据interval绘制相同间隔的10个圈
        for (let i = interval; i <= interval * 10; i += interval) {
            // 画圆并添加到图层
            me.addFeature(name, me.createCircleFeature([center, i, 360], { style: line }));
            // 第一圈和最后一圈标识距离
            if (i == interval || i == interval * 10) {
                // 添加距离标识
                me.addModifyDistance({ name, center, distance: i, style: label });
            }
        }
    }

    /**
     * 添加距离标识
     *
     * @param {*} {
     * name 图层名称,
     * center 中心点,
     * distance 距离（米）,
     * style 样式 }
     * @memberof mixinModify
     */
    addModifyDistance({ name, center, distance, style }: any) {
        // 将米转换为公里
        distance = distance / 1000;
        const me = this as any,
            // 距离文本
            label = distance + 'km';
        // 设置距离文本
        style.text.text = label;
        center = me.rhumbDestination(center, distance, 90)
        // 添加距离标识
        me.addFeature(name, me.createPoint(center, { style }));
    }

    /**
     *
     *
     * @param {*} {
     * center 中心点,
     * name 图层名称,
     * interval 绘制间隔（米）
     * }
     * @param {*} {
     * line 线样式,
     * label 文字样式,
     * }
     * @memberof mixinModify
     */
    addModifyLine({ name, center, interval }: any, { line, label }: any) {
        // 将米转换为公里再乘10
        interval = (interval / 1000) * 10;
        const me = this as any;
        // 每15度画一条辐射线
        for (let i = -180; i < 180; i += 15) {
            // 计算辐射线结束位置
            const newPoint = me.rhumbDestination(center, interval, i),
                // 辐射线样式
                style = cloneDeep(line);
            if (i % 45 == 0) {
                // 每45度线为实线
                delete style.stroke.lineDash;
                // 每45度线添加角度标识
                me.addModifyAngle({ center, name, interval, style: label, bearing: i });
            }
            // 添加辐射线
            me.addFeature(name, me.createLineFeature([center, newPoint], { style }));
        }
        // setTimeout(() => {
        //     me.changeModifyAnglesText(name);
        // }, 1000);
    }

    // 安全射界角度标识类型
    modifyFeatureType: string = 'modifyAngle';

    /**
     * 添加角度标识
     *
     * @param {*} {
     * center 中心点,
     * name 图层名称,
     * interval 绘制间隔（米）,
     * bearing 角度,
     * style 样式 }
     * @memberof mixinModify
     */
    addModifyAngle({ center, name, interval, bearing, style }: any) {
        const me = this as any,
            // 获取文字坐标 在绘制间隔的基础上加7
            textPoint = me.rhumbDestination(center, interval + 7, bearing),
            // 将角度转换为0-360度
            azimuth = bearingToAzimuth(bearing);
        // 设值文字
        style.text.text = azimuth + "°";
        // 添加角度标识
        me.addFeature(name, me.createPoint(textPoint, {
            // 标识，用于查询
            featureType: me.modifyFeatureType,
            // 实际角度
            azimuth: azimuth,
            // 当前样式
            oldStyle: style,
            style
        }));
    }

    /**
     * 改变角度标识显示文字
     *
     * @param {string} name 图层名称
     * @param {string} [isdensity = true] 是否显示为密位
     * @memberof mixinModify
     */
    changeModifyAnglesText(name: string, isdensity: boolean = true) {
        const me = this as any,
            list = me.getFeatures(name, { featureType: me.modifyFeatureType });
        list.forEach((feature: any) => {
            const {
                // 实际角度
                azimuth,
                // 旧有样式
                oldStyle } = feature;
            let text;
            if (isdensity) {
                // 显示为密位
                text = (azimuth * 100 / 6).toFixed(0).toString();
            } else {
                // 显示为角度
                text = azimuth + "°";
            }
            // 重设文字
            oldStyle.text.text = text;
            // 通过重设样式改变文字
            feature.setStyle(me.getStyle(oldStyle))
        })
    }

    // 安全区与禁射区透明度
    @Prop({ default: 0.5 })
    readonly modifyAreaOpacity!: number;
    // 安全区与禁射区绘制配置
    @Prop()
    readonly modifyArea!: Object;
    // 默认配置
    defaultModifyArea: any = {
        // 字段映射配置
        // 对应modifyData中的数据，任何一字段没值都不会显示
        fieldConfig: {
            type: "type",
            label: "name",
            radius1: 'startRadius',
            radius2: 'endRadius',
            bearing1: 'startAngle',
            bearing2: 'endAngle'
        },
        // 扇形
        area: {
            fill: {}
        },
        // 文字
        label: {
            text: {
                fill: {
                    color: "blue"
                }
            }
        },
        // 根据type设置扇形颜色
        areaColors: ['', '#00FF00', 'red']
    }
    // 最终配置
    get finalModifyArea() {
        return defaultsDeep(this.modifyArea, this.defaultModifyArea);
    }

    /**
     *
     * 添加安全区与禁射区
     * @param {*} { center 中心点, list 数据}
     * @memberof mixinModify
     */
    addModifyArea({ center, list }: any) {
        const me = this as any,
            // 射界图层名称
            name = me.finalModify.name,
            { fieldConfig, area, areaColors, label, ...params } = me.finalModifyArea,
            // 区域图层名称
            areaName = name + 'Area',
            // 区域文字图层名称
            labelName = name + 'Label';
        // 创建一个新的图层
        me.addLayer({
            className: 'ol-modify-layer',
            name: areaName,
            // 安全射界透明度单独配置
            opacity: me.modifyAreaOpacity,
            ...params
        });
        // 添加文字图层
        // 文字单独放一层避免文字透明
        me.addLayer({
            name: labelName,
            ...params
        });
        // 遍历数据源
        list.forEach((item: any) => {
            const data = getDataByConfig(item, fieldConfig);
            if (data) {
                // 设值数据
                data.coordinate = center;
                // 将米转为公里
                data.radius1 = toFinite(data.radius1) / 1000;
                data.radius2 = toFinite(data.radius2) / 1000;
                // 区域样式
                const style = cloneDeep(area);
                // 根据类型设值区域颜色
                set(style, 'fill.color', areaColors[data.type])
                // 创建扇形区域
                const feature = me.createFanShapedFeature(data, { style })
                // 添加扇形
                me.addFeature(areaName, feature);
                // 添加区域标识
                me.addModifyAreaLabel({ name: labelName, feature, label: data.label, style: label })
            }
        })
    }

    /**
     *
     * 添加区域标识
     * @param {*} {
     * name 图层名称,
     * feature 区域对象,
     * label 文字,
     * style 样式
     * }
     * @memberof mixinModify
     */
    addModifyAreaLabel({ name, feature, label, style }: any) {
        const me = this as any;
        // 设置文字
        set(style, 'text.text', label);
        me.addFeature(name, me.createFeature({
            // 区域对象中心点
            geometry: feature.getGeometry().getInteriorPoint()
        }, {
            style
        }));
    }

    /**
     * 清除所有安全射界
     * 注意这是根据modify.name图层名称配置来清除对应的图层
     * 在开发中图层命名不要以此名称开头，否则会被清除掉
     *
     * @memberof mixinModify
     */
    clearModify() {
        const me = this as any,
            // 安全射界图层名称
            layerName = me.finalModify.name;
        me.removeLayer(function (item: any) {
            const name = item.name;
            if (name) {
                // 凡是以安全射界图层名称开头的图层都被移除掉
                return name.indexOf(layerName) == 0;
            }
            return false
        })
    }
}
