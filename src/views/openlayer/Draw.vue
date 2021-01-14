<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :geoCode="map.geoCode" 行政区划编码 geoCode/layers必须配置一个
    :drawList="map.drawList" 画布可用模块
    @drawend="onDrawend" 绘制结束后抛出事件
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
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
