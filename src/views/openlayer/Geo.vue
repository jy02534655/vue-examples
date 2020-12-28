<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :geoStyle="map.geoStyle" 行政区划图层样式配置
    :geoCode="map.geoCode" 行政区划编码
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :geoStyle="map.geoStyle"
        :geoCode="map.geoCode"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";

@Component({ name: "OpenlayerGeo", components: { zbMapOpenlayers } })
export default class OpenlayerGeo extends Vue {
    map: any = {
        // 行政区划图层样式配置
        // 以下是默认配置
        geoStyle: {
            // 填充样式
            fill: {
                color: `rgba(255,255,255,0.4)`
            },
            // 边框样式
            stroke: {
                color: "#3399CC",
                width: 1
            }
        },
        // 行政区划编码,可用行政编码查询
        // 无须配置中心点,会自动居中并缩放到合适的显示级别
        // https://datav.aliyun.com/tools/atlas/#&lat=30.332329214580188&lng=106.72278672066881&zoom=3.5
        geoCode: "520000"
    };
}
</script>
