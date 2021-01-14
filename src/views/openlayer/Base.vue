<template>
    <!--
    class="h_100" 高度100%
    :center="map.center" 地图默认中心点
    :view="map.view" openlayer-view配置
    :layers="map.layers" 自定义底图配置
    -->
    <zbMapOpenlayers
        class="h_100"
        :center="map.center"
        :view="map.view"
        :layers="map.layers"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";

@Component({ name: "OpenlayerBase", components: { zbMapOpenlayers } })
export default class OpenlayerBase extends Vue {
    map: any = {
        // 地图默认中心点，使用layers配置显示底图时必须设值
        // 也可以在view中配置
        center: [107, 26.8],
        // openlayer-view配置,具体可用配置
        // https://openlayers.org/en/latest/apidoc/module-ol_View-View.html
        view: {
            zoom: 8
        },
        // 底图配置组
        layers: [
            {
                // 请求路径
                url: "http://11.1.1.49:9013/geoserver/gzwlw/wms",
                // 请求参数
                params: {
                    layers: "gzwlw:city_region"
                },
                // 分组类型 base:底图 map:数据图
                // 设值为base的底图同时只能存在一个
                type: "base",
                // 标题 用于分组显示
                title: "市级",
                // 底图类型 Tile:瓦片 Image:图片
                layertype: "Tile"
            },
            {
                url: "http://11.1.1.49:9013/geoserver/gzwlw/wms",
                params: {
                    layers: "gzwlw:county_region"
                },
                type: "base",
                title: "县级",
                layertype: "Tile"
            }
        ]
    };
}
</script>