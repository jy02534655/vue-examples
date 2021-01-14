<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :imageStaticData="map.imageStaticData" 静态底图数据源
    :geoCode="map.geoCode" 行政区划编码 geoCode/layers必须配置一个
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :imageStatic="map.imageStatic"
        :imageStaticData="map.imageStaticData"
        :geoCode="map.geoCode"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";

@Component({ name: "OpenlayerImage", components: { zbMapOpenlayers } })
export default class OpenlayerImage extends Vue {
    map: any = {
        // 静态底图数据源
        imageStaticData: [
            {
                // 图片范围
                imageExtent: ["102.599", "22.79", "163.219", "30.13"],
                // 图片地址
                url:
                    "http://11.1.1.49:18122//warn-data/radar_img//PUZZLE/20200724/202007240648.png"
            }
        ],
        geoCode: "520000"
    };
}
</script>
