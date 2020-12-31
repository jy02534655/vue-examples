<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :drawControls="map.drawControls" 绘制组件组配置
    :drawLayer="map.drawLayer" 画布图层配置
    :drawConfig="map.drawConfig" 画布配置
    :geoCode="map.geoCode" 行政区划编码 geoCode/layers必须配置一个
    :drawList="map.drawList" 画布可用模块
    @drawend="onDrawend" 绘制结束后抛出事件
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :drawControls="map.drawControls"
        :drawLayer="map.drawLayer"
        :drawConfig="map.drawConfig"
        :geoCode="map.geoCode"
        :drawList="map.drawList"
        @drawend="onDrawend"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";

@Component({ name: "OpenlayerDraw", components: { zbMapOpenlayers } })
export default class OpenlayerDraw extends Vue {
    map: any = {
        // 绘制组件组配置
        // 以下为默认配置
        drawControls: {
            // 绘制开始提示语
            helpMsg: "单击此处开始绘图",
            // 绘制线配置
            line: {
                // 绘制提示语
                helpMsg: "单击此处可继续绘制线条",
                // 控件按钮
                btn: {
                    // 提示文案
                    title: "绘制线",
                    // 按钮样式
                    className: "ico ico-line"
                }
            },
            // 绘制多边形配置
            polygon: {
                helpMsg: "单击此处可继续绘制多边形",
                btn: {
                    title: "绘制多边形",
                    className: "ico ico-polygon"
                }
            },
            // 绘制圆配置
            circle: {
                helpMsg: "单击此处可继续绘制圆",
                btn: {
                    title: "绘制圆",
                    className: "ico ico-circle"
                }
            },
            // 清除功能
            clear: {
                btn: {
                    title: "清除",
                    className: "ico ico-clear"
                }
            }
        },
        // 画布图层配置 用于绘制结束后
        // 对应createLayer方法中的普通图层配置参数
        // 以下为默认配置
        drawLayer: {
            style: {
                fill: {
                    color: "rgba(255, 255, 255, 0.5)"
                },
                stroke: {
                    color: "blue",
                    width: 1
                }
            }
        },
        // 画布配置
        // 以下为默认配置
        // 可用配置
        // https://openlayers.org/en/latest/apidoc/module-ol_layer_Layer-Layer.html
        // 不可配置source、type
        drawConfig: {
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
        },
        geoCode: "520000",
        // 画布可用模块,对应drawControls配置第一级名称
        drawList: ["line", "polygon", "circle", "clear"]
    };
    // 绘制结束后
    // type 绘制类型
    // list 绘制点位集合
    onDrawend(type: string, list: any) {
        console.log("onDrawend", type, list);
    }
}
</script>
