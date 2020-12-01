<template>
    <zbMapOpenlayers
        class="h_100"
        :center="map.center"
        :extent="map.extent"
        :layers="map.layers"
        :geoCode="map.geoCode"
        :zoom="map.zoom"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import zbMapOpenlayers from "@/components/map/openlayers/main.vue";
import jsonStore from "@/utils/store/json";
@Component({ name: "index", components: { zbMapOpenlayers } })
export default class index extends Vue {
    map: any = {
        // center: [0, 0],
        // extent: [100, 25, 110, 35],
        // layers: [
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:dx",
        //         type: "base",
        //         title: "电子"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:dz",
        //         type: "base",
        //         title: "地形"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:wx",
        //         type: "base",
        //         title: "卫星"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:heliu",
        //         type: "map",
        //         title: "河流"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:xian",
        //         type: "map",
        //         title: "区划线"
        //     }
        // ],
        // geo例子
        geoCode: "100000"
    };

    created() {
        // // 读取全国数据用来生成下载指令去下载geo数据
        // // https://github.com/GitWuJun/GeoJsonFileCrawler 这里的工具下载
        // jsonStore.getGeo("230100").then(({ features }: any) => {
        //     console.log(features);
        //     features.forEach(({ properties }: any) => {
        //         // 排除掉没名字的全国
        //         if (properties.name) {
        //             console.log(`::下载`, properties.name);
        //             console.log(`npm run server `, properties.adcode);
        //         }
        //     });
        // });
    }
}
</script>
<style scoped>
</style>
