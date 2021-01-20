<template>
    <!--
    class="h_100" 高度100%
    :geoCode="map.geoCode" 行政区划编码
    -->
    <zbMapOpenlayers
        class="h_100"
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
        // 行政区划编码,可用行政编码查询
        // 无须配置中心点,会自动居中并缩放到合适的显示级别
        // https://datav.aliyun.com/tools/atlas/#&lat=30.332329214580188&lng=106.72278672066881&zoom=3.5
        geoCode: "520000"
    };
}
</script>
