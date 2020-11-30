<template>
    <zbMapOpenlayers
        class="h_100"
        :center="map.center"
        :extent="map.extent"
        :layers="map.layers"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import zbMapOpenlayers from "@/components/map/openlayers/main.vue";
@Component({ name: "index", components: { zbMapOpenlayers } })
export default class index extends Vue {
    map: any = {
        center: [103.52, 29.18],
        extent: [100, 25, 110, 35],
        layers: [
            {
                url: "http://11.1.1.92:47880/geoserver/ls/wms",
                layers: "ls:dx",
                type: "base",
                title: "电子"
            },
            {
                url: "http://11.1.1.92:47880/geoserver/ls/wms",
                layers: "ls:dz",
                type: "base",
                title: "地形"
            },
            {
                url: "http://11.1.1.92:47880/geoserver/ls/wms",
                layers: "ls:wx",
                type: "base",
                title: "卫星"
            },
            {
                url: "http://11.1.1.92:47880/geoserver/ls/wms",
                layers: "ls:heliu",
                type: "map",
                title: "河流"
            },
            {
                url: "http://11.1.1.92:47880/geoserver/ls/wms",
                layers: "ls:xian",
                type: "map",
                title: "区划线"
            }
        ]
    };
}
</script>
<style scoped>
</style>
