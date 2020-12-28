<template>
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :center="map.center"
        :viewConfig="map.viewConfig"
        :layers="map.layers"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";

@Component({ name: "OpenlayerBase", components: { zbMapOpenlayers } })
export default class OpenlayerBase extends Vue {
    map: any = {
        center: [107, 26.8],
        viewConfig: {
            zoom: 8
        },
        layers: [
            {
                url: "http://11.1.1.49:9013/geoserver/gzwlw/wms",
                layers: "gzwlw:city_region",
                type: "base",
                title: "市级"
            },
            {
                url: "http://11.1.1.49:9013/geoserver/gzwlw/wms",
                layers: "gzwlw:county_region",
                type: "base",
                title: "县级"
            }
        ]
    };
}
</script>
<style scoped>
</style>
