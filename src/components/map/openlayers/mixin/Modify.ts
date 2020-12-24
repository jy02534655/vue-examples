import { Component, Vue, Watch, Prop } from 'vue-property-decorator';
import { isEmpty, defaults, cloneDeep, toFinite } from "lodash";
import { bearingToAzimuth } from "@turf/turf"
@Component({
})
export class mixinModify extends Vue {
    // 安全射界中心点
    @Prop()
    modifyCenter!: any;
    @Watch('modifyCenter', { immediate: true })
    updatemodifyCenter(v: any) {
        const me = this as any;
        me.nextTickLoad(me.addModifyLayer, v);
    }

    // 安全射界绘制配置
    @Prop()
    readonly modify!: Object;
    // 默认配置
    defaultModify: any = {
        // 图层名称
        name: "modifyLayer",
        // 画圆间隔(米)
        interval: 10000,
        // 圆样式
        circle: {
            stroke: {
                color: "red",
                // 虚线
                lineDash: [3, 3],
                width: 0.8
            }
        },
        // 距离样式
        circleText: {
            text: {
                fill: {
                    color: "blue"
                },
                offsetX: 15,
                offsetY: -10
            }
        },
        // 直线样式
        line: {
            stroke: {
                color: "red",
                // 虚线
                lineDash: [3, 3],
                width: 0.8
            }
        },
        // 角度样式
        lineText: {
            text: {
                fill: {
                    color: "blue"
                }
            }
        },
        // 安全区与禁射区样式
        area: {},
        // 字段映射配置
        fieldConfig: {
            type: "type",
            label: "name",
            radius1: 'startRadius',
            radius2: 'endRadius',
            bearing1: 'startAngle',
            bearing2: 'endAngle'
        }
    }
    // 最终配置
    get finalModify() {
        return defaults(this.modify, this.defaultModify);
    }
    /**
     * 以中心点绘制安全射界
     *
     * @param {*} center 中心点
     * @memberof mixinModify
     */
    addModifyLayer(center: any) {
        const me = this as any, { name, ...params } = me.finalModify;
        // 添加图层
        me.addLayer({
            name: name
        });
        me.addModifyCircle({ center, name, ...params });
        me.addModifyLine({ center, name, ...params });
    }
    /**
     * 绘制安全射界范围
     *
     * @param {*} {
     * name 图层名称,
     * center 中心点,
     * interval 绘制间隔（米）
     * circleText 距离样式
     * circle 圆样式
     * }
     * @memberof mixinModify
     */
    addModifyCircle({ name, center, interval, circleText, circle }: any) {
        const me = this as any;
        // 根据interval绘制相同间隔的10个圈
        for (let i = interval; i <= interval * 10; i += interval) {
            // 画圆并添加到图层
            me.addFeature(name, me.createCircleFeature([center, i, 360], null, circle));
            // 第一圈和最后一圈标识距离
            if (i == interval || i == interval * 10) {
                // 添加距离标识
                me.addModifyDistance({ name, center, distance: i, style: circleText });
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
        me.addFeature(name, me.createPoint(center, null, style));
    }
    /**
     *
     *
     * @param {*} {
     * center 中心点,
     * name 图层名称,
     * interval 绘制间隔（米）,
     * line 直线样式 ,
     * lineText 角度样式}
     * @memberof mixinModify
     */
    addModifyLine({ center, name, interval, line, lineText }: any) {
        // 将米转换为公里再乘10
        interval = (interval / 1000) * 10;
        const me = this as any;
        // 每15度画一条辐射线
        for (let i = -180; i < 180; i += 15) {
            const newPoint = me.rhumbDestination(center, interval, i), style = cloneDeep(line);
            if (i % 45 == 0) {
                // 每45度线为实线
                delete style.stroke.lineDash;
                // 每45度线添加角度标识
                me.addModifyAngle({ center, name, interval, style: lineText, bearing: i });
            }
            me.addFeature(name, me.createLineFeature([center, newPoint], null, style));
        }
        // setTimeout(() => {
        //     me.changeModifyAnglesText(name);
        //     setTimeout(() => {
        //         me.changeModifyAnglesText(name, false);
        //     }, 1000);
        // }, 1000);
    }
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
        me.addFeature(name, me.createPoint(textPoint, { featureType: 'modifyAngle', azimuth: azimuth, oldStyle: style }, style));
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
            list = me.getFeatures(name, { featureType: 'modifyAngle' });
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
            oldStyle.text.text = text;
            feature.setStyle(me.getStyle(oldStyle))
        })
    }

    // 安全区与禁射区数据
    @Prop()
    modifyData!: any;
    get modifyBigData() {
        return { list: this.modifyData, center: this.modifyCenter }
    }
    // 监听数据
    @Watch("modifyBigData", { immediate: true })
    updatedModifyBigData({ list, center }: any) {
        const me = this as any;
        if (!isEmpty(list) && !isEmpty(center)) {
            me.nextTickLoad(me.addModifyArea, { list, center });
        }
    }

    addModifyArea({ center, list }: any) {
        const me = this as any,
            { name, fieldConfig } = me.finalModify,
            areaName = name + 'Area',
            labelName = name + 'Label';
        // 创建一个新的图层
        // 图层加一个透明样式
        // 这样方便处理样式
        me.addLayer({
            className: 'ol-modify-layer',
            name: areaName
        });
        me.addLayer({
            name: labelName
        });
        list.forEach((item: any) => {
            const data = me.getDataByConfig(item, fieldConfig);
            if (data) {
                data.coordinate = center;
                data.radius1 = toFinite(data.radius1) / 100;
                data.radius2 = toFinite(data.radius2) / 100;
                const feature = me.createFanShapedFeature(data, {}, {
                    fill: {
                        color: "#00FF00"
                    }
                })
                me.addFeature(areaName, feature);
                me.addFeature(labelName, me.createFeature({
                    geometry: feature.getGeometry().getInteriorPoint()
                }, {
                    style: {
                        text: {
                            text: data.label,
                            fill: {
                                color: "blue"
                            }
                        }
                    }
                }));
            }
        })
    }

}
