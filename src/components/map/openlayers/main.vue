<template>
    <div>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch } from "vue-property-decorator";
import "ol/ol.css";
import { Map, View } from "ol";

import TileLayer from "ol/layer/Tile";
import TileWMS from "ol/source/TileWMS";

import ImageLayer from "ol/layer/Image";
import ImageWMS from "ol/source/ImageWMS";
import { transform, transformExtent } from "ol/proj";

import LayerSwitcher from "ol-layerswitcher";
import { BaseLayerOptions, GroupLayerOptions } from "ol-layerswitcher";

import { groupBy, isEmpty } from "lodash";
@Component({
    name: "ZbMapOpenlayers"
})
export default class ZbMapOpenlayers extends Vue {
    // 默认坐标系配置
    // 有EPSG:4326和EPSG:3857
    @Prop({
        default: "EPSG:4326"
    })
    projection!: string;

    // 数据源坐标系
    // 无值则不会转换
    @Prop()
    sourceProjection!: string;

    // 默认中心点
    @Prop({
        default: null
    })
    center!: any;
    // 监听中心点数据
    @Watch("center", { immediate: true })
    updatedCenter(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            // 设值中心点
            me.getView().setCenter(me.transform(v));
        });
    }

    // [minx,miny,maxx,maxy]
    // 显示范围
    // minZoom和maxZoom会被此配置影响
    @Prop({
        default: null
    })
    extent!: any;

    // 最小缩放级别
    @Prop({
        default: 0
    })
    minZoom!: number;
    // 当前缩放级别
    @Prop({
        default: 12
    })
    zoom!: number;
    // 最大缩放级别
    @Prop({
        default: 28
    })
    maxZoom!: number;

    // 自定义图层
    @Prop({
        default: function () {
            return [];
        }
    })
    layers!: any;
    @Watch("layers", { immediate: true })
    updateLayers(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            me.addLayers(v);
        });
    }

    // 定义地图对象
    map: any = null;
    mounted() {
        // 初始化地图
        this.initMap();
    }
    // 初始化地图
    initMap() {
        const me = this as any,
            viewParams: any = {
                // 坐标系
                projection: me.projection,
                // 最小缩放级别
                minZoom: me.minZoom,
                // 当前缩放级别
                zoom: me.zoom,
                // 最大缩放级别
                maxZoom: me.maxZoom
            };
        if (me.extent) {
            // 设值显示范围
            viewParams.extent = me.transformExtent(me.extent);
        }
        // 地图实例
        me.map = new Map({
            // 在当前视图中直接绘制
            // 不使用id是为了避免id重复
            target: me.$el,
            view: new View(viewParams)
        });
    }
    // 获取基础图层对象，用于管理地图的中心、分辨率和旋转等。
    getView() {
        return this.map.getView();
    }

    // 根据配置转换坐标
    transform(coordinate: any) {
        return this.transformFun(coordinate, transform);
    }
    // 转换范围坐标
    transformExtent(coordinate: any) {
        return this.transformFun(coordinate, transformExtent);
    }
    // 根据方法转换坐标
    // 坐标数据
    // 转换方法
    transformFun(coordinate: any, fun: Function) {
        const {
            // 当前数据格式
            sourceProjection,
            // 目标数据格式
            projection
        } = this as any;
        // 当前数据格式不为空则调用转换方法转换数据
        return !sourceProjection
            ? coordinate
            : fun(coordinate, sourceProjection, projection);
    }

    addLayers(v: any) {
        const me = this as any, data = groupBy(v, "type");
        if (!isEmpty(data)) {
            const { map, base } = data,
                baseLayers = [];
            map.forEach((item, index) => {
                if (index == 0) {
                    item.visible = true;
                }
                const { url, layers, ...layersParams } = item;
                baseLayers.push(me.getLayer(layersParams, {
                    url, params: { layers }
                }));
            });
            // const baseMaps = new LayerGroup({
            //     title: "Base maps",
            //     layers: baseMaps
            // } as GroupLayerOptions);
        }
    }

    getLayer(layersParams: any, sourceParams: any, type = "Tile") {
        let layer: any, source;
        switch (type) {
            case "Tile":
                layer = new TileLayer(layersParams);
                source = new TileWMS(sourceParams);
                break;
            case "Image":
                layer = new ImageLayer(layersParams);
                source = new ImageWMS(sourceParams);
                break;
            default:
                break;
        }
        layer.setSource(source);
        return layer;
        // this.map.addLayer(layer);
    }
}
</script>

