<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :center="map.center" 地图默认中心点
    :mapConfig="map.mapConfig" openlayer-map配置
    :view="map.view" openlayer-view配置
    :layers="map.layers" 自定义底图配置
    :layersFieldConfig="map.layersFieldConfig" 底图数据字段映射配置
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :center="map.center"
        :mapConfig="map.mapConfig"
        :view="map.view"
        :layers="map.layers"
        :layersFieldConfig="map.layersFieldConfig"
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
        // openlayer-map配置,具体可用配置
        // https://openlayers.org/en/latest/apidoc/module-ol_Map-Map.html
        // 请勿配置target与view配置
        mapConfig: null,
        // openlayer-view配置,具体可用配置
        // https://openlayers.org/en/latest/apidoc/module-ol_View-View.html
        // 默认配置为
        // {
        //     // 默认坐标系配置
        //     // 有EPSG:4326和EPSG:3857
        //     // 如无必要请勿修改
        //     projection: "EPSG:4326",
        //     minZoom: 0,
        //     zoom: 12,
        //     maxZoom: 28
        // },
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
        ],
        // 底图数据字段映射配置
        // 以下为默认配置
        // 如果配置必须全部配置
        layersFieldConfig: {
            url: "url",
            params: "params",
            type: "type",
            title: "title",
            layertype: "layertype"
        }
    };
}
</script>