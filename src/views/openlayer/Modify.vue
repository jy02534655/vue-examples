<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :modifyData="map.modifyData" 安全区与禁射区数据
    :modifyCenter="map.modifyCenter" 安全射界中心点 中心点和数据同时存在才会绘制安全射界
    :modify="map.modify" 安全射界绘制配置
    :modifyAreaOpacity="map.modifyAreaOpacity" 安全射界透明度
    :modifyArea="map.modifyArea" 安全区与禁射区绘制配置
    :geoCode="map.geoCode" 行政区划编码 geoCode/layers必须配置一个
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :modifyData="map.modifyData"
        :modifyCenter="map.modifyCenter"
        :modify="map.modify"
        :modifyAreaOpacity="map.modifyAreaOpacity"
        :modifyArea="map.modifyArea"
        :geoCode="map.geoCode"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";

@Component({ name: "OpenlayerModify", components: { zbMapOpenlayers } })
export default class OpenlayerModify extends Vue {
    map: any = {
        // 安全射界中心点
        modifyCenter: [107, 27],
        // 安全区与禁射区数据
        modifyData: [
            {
                id: "1",
                // 类型,决定射界背景色
                // 根据序号对应modifyArea.areaColors配置
                type: "1",
                // 显示名称
                name: "T00014",
                // 开始半径（米）
                startRadius: "10000.0",
                // 结束半径（米）
                endRadius: "30000.0",
                // 开始角度 如果角度超过180会自动转为对应的负角度
                startAngle: "-45.0",
                // 结束角度 如果角度超过180会自动转为对应的负角度
                endAngle: "14.0"
            },
            {
                id: "2",
                type: "1",
                name: "T00012",
                startRadius: "10000.0",
                endRadius: "100000.0",
                startAngle: "240.0", // -120
                endAngle: "255.0" // -105
            },
            {
                id: "3",
                type: "1",
                name: "T00013",
                startRadius: "10000.0",
                endRadius: "20000.0",
                startAngle: "-135.0",
                endAngle: "14.0"
            },
            {
                id: "4",
                type: "1",
                name: "T00016",
                startRadius: "20000.0",
                endRadius: "30000.0",
                startAngle: "210.0", // -150
                endAngle: "270.0" // -90
            },
            {
                id: "5",
                type: "2",
                name: "T00018",
                startRadius: "30000.0",
                endRadius: "100000.0",
                startAngle: "165.0",
                endAngle: "180.0"
            },
            {
                id: "6",
                type: "1",
                name: "T00017",
                startRadius: "30000.0",
                endRadius: "100000.0",
                startAngle: "59.0",
                endAngle: "75.0"
            },
            {
                id: "7",
                type: "1",
                name: "T00019",
                startRadius: "40000.0",
                endRadius: "100000.0",
                startAngle: "59.0",
                endAngle: "90.0"
            },
            {
                id: "8",
                type: "1",
                name: "T00015",
                startRadius: "20000.0",
                endRadius: "50000.0",
                startAngle: "14.0",
                endAngle: "45.0"
            },
            {
                id: "9",
                type: "2",
                name: "T00010",
                startRadius: "10000.0",
                endRadius: "60000.0",
                startAngle: "0.0",
                endAngle: "14.0"
            },
            {
                id: "10",
                type: "1",
                name: "T00011",
                startRadius: "10000.0",
                endRadius: "30000.0",
                startAngle: "225.0",
                endAngle: "270.0"
            },
            {
                id: 0,
                name: "",
                type: 0,
                startRadius: 0,
                endRadius: 0,
                startAngle: null,
                endAngle: null
            }
        ],
        // 安全射界绘制配置
        // 以下为默认配置
        // 为了展示效果interval配置不是默认配置
        // 还可以配置createLayer方法中的普通图层配置参数
        modify: {
            // 图层名称
            name: "modifyLayer",
            // 画圆间隔(米) 默认为1000
            interval: 10000,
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
                // 不可配置text.text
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
            // 辐射线样式配置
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
                // 不可配置text.text
                label: {
                    text: {
                        fill: {
                            color: "blue"
                        }
                    }
                }
            }
        },
        // 安全区与禁射区透明度
        // 以下为默认配置
        modifyAreaOpacity: 0.5,
        // 安全区与禁射区绘制配置
        // 以下为默认配置
        // 还可以配置createLayer方法中的普通图层配置参数
        defaultModifyArea: {
            // 字段映射配置
            // 对应modifyData中的数据，任何一字段没值都不会显示
            fieldConfig: {
                type: "type",
                label: "name",
                radius1: "startRadius",
                radius2: "endRadius",
                bearing1: "startAngle",
                bearing2: "endAngle"
            },
            // 扇形样式配置
           // 不可配置fill.color
            area: {},
            // 文字样式配置
            // 不可配置text.text
            label: {
                text: {
                    fill: {
                        color: "blue"
                    }
                }
            },
            // 扇形颜色配置
            // 由modifyData中type字段决定
            areaColors: ["", "#00FF00", "red"]
        },
        geoCode: "520000"
    };

    // created() {
    //     const me = this as any;
    //     setTimeout(() => {
    //         me.$refs.map.clearModify();
    //     }, 5000);
    // }
}
</script>
