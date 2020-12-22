<template>
    <div></div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch, Emit } from "vue-property-decorator";
import "ol/ol.css";
// 基础模块
import { Map, View } from "ol";

// 底图分组
import LayerGroup from "ol/layer/Group";

// 瓦片模块
import TileLayer from "ol/layer/Tile";
import TileWMS from "ol/source/TileWMS";

// 图片模块
import ImageLayer from "ol/layer/Image";
import ImageWMS from "ol/source/ImageWMS";
import { transform, transformExtent } from "ol/proj";

// 分组动态切换模块
import "ol-layerswitcher/dist/ol-layerswitcher.css";
import LayerSwitcher from "ol-layerswitcher";
import { BaseLayerOptions, GroupLayerOptions } from "ol-layerswitcher";

// geo模块
import GeoJSON from "ol/format/GeoJSON";

// 普通图层
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";

import { Base64 } from "js-base64";

// 点位样式
import {
    Fill,
    Stroke,
    Circle,
    Style,
    Text,
    RegularShape,
    Icon
} from "ol/style";

import OlGeomPoint from "ol/geom/Point";
// 图上图标相关
import OlFeature from "ol/Feature";

import {
    groupBy,
    isEmpty,
    get,
    isFunction,
    isNumber,
    pickBy,
    isPlainObject
} from "lodash";
import { mixinDraw } from "./mixin/Draw";
@Component({
    name: "ZbMapOpenlayers",
    mixins: [mixinDraw]
})
export default class ZbMapOpenlayers extends Vue {
    // 点击标注点抛出事件
    @Emit("pointclick") pointclick() {}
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
    /**
     * @description
     * @param {any} v: any
     */
    updatedCenter(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            // 设值中心点
            me.setCenter(me.transform(v));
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
        /**
         * @description
         * @returns {any}
         */
        default: function () {
            return [];
        }
    })
    // 底图配置组
    // url:请求路径
    // layers: 请求参数
    // type: base 分组类型 底图 map 数据图
    // title: 标题
    // layertype: 底图类型 Tile 瓦片 Image 图片，默认为Tile
    // layers:[{
    //     url: "http://11.1.1.92:47880/geoserver/ls/wms",
    //     layers: "ls:dx",
    //     type: "base",
    //     title: "电子"
    // },
    // {
    //     url: "http://11.1.1.92:47880/geoserver/ls/wms",
    //     layers: "ls:dz",
    //     type: "base",
    //     title: "地形"
    // },
    // {
    //     url: "http://11.1.1.92:47880/geoserver/ls/wms",
    //     layers: "ls:wx",
    //     type: "base",
    //     title: "卫星"
    // },
    // {
    //     url: "http://11.1.1.92:47880/geoserver/ls/wms",
    //     layers: "ls:heliu",
    //     type: "map",
    //     title: "河流"
    // },
    // {
    //     url: "http://11.1.1.92:47880/geoserver/ls/wms",
    //     layers: "ls:xian",
    //     type: "map",
    //     title: "区划线"
    // }];
    //
    layers!: any;
    @Watch("layers", { immediate: true })
    /**
     * 监听底图配置组
     */
    updateLayers(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            // 添加底图
            me.addLayers(v);
        });
    }

    // geo行政区划
    @Prop({
        default: null
    })
    geoCode!: any;
    // 监听中心点数据
    @Watch("geoCode", { immediate: true })
    /**
     * @description
     * @param {any} v: any
     */
    updatedGeoCode(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            me.addGeoLayer(v);
        });
    }

    // 定义地图对象
    map: any = null;
    /**
     * @description
     */
    mounted() {
        // 初始化地图
        this.initMap();
    }
    /**
     * 初始化地图
     * @description
     */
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
        // 保存并实例化地图实例
        const map = (me.map = new Map({
            // 在当前视图中直接绘制
            // 不使用id是为了避免id重复
            target: me.$el,
            view: new View(viewParams)
        }));

        // 添加自定义组件
        me.addControls(map);

        // 点击地图时
        map.on("click", function (evt) {
            const { feature, data } = me.getFeatureByEvt(map, evt);
            if (data) {
                me.pointclick(
                    data,
                    feature.getGeometry().getCoordinates(),
                    map,
                    me
                );
            }
        });
        // 监听鼠标移动到点事件
        map.on("pointermove", function (evt) {
            // 有数据的点移动到上面改变鼠标形状
            const { data } = me.getFeatureByEvt(map, evt);
            let cursor = "inherit";
            if (data) {
                cursor = "pointer";
            }
            map.getViewport().style.cursor = cursor;
        });
    }

    // 根据参数获取当前点和点的数据
    getFeatureByEvt(map: any, evt: any) {
        const feature: any = map.getFeaturesAtPixel(evt.pixel)[0];
        let data;
        if (feature) {
            data = feature.values_.data;
        }
        return { feature, data };
    }

    /**
     * 获取基础图层对象，用于管理地图的中心、分辨率和旋转等。
     * @returns {any}
     */
    getView() {
        return this.getMap().getView();
    }
    /**
     * 获取地图对象
     * @returns {any}
     */
    getMap() {
        return this.map;
    }

    /**
     *  根据配置转换坐标
     * @param {any} coordinate: any 待转化坐标
     */
    transform(coordinate: any) {
        return this.transformFun(coordinate, transform);
    }
    /**
     *  转换范围坐标
     * @param {any} coordinate: any 待转化坐标范围
     */
    transformExtent(coordinate: any) {
        return this.transformFun(coordinate, transformExtent);
    }
    /**
     * 根据方法转换坐标
     * @param {any} coordinate: any 待转化坐标
     * @param {any} fun: Function 转换方法
     */
    transformFun(coordinate: any, fun: Function) {
        const {
            // 当前数据格式
            sourceProjection,
            // 目标数据格式
            projection
        } = this as any;
        // 当前数据格式不为空或者不相同时则调用转换方法转换数据
        return !sourceProjection || sourceProjection == projection
            ? coordinate
            : fun(coordinate, sourceProjection, projection);
    }

    /**
     * 根据底图配置组添加底图
     * @param {any} v: any 配置组数据
     */
    addLayers(v: any) {
        const me = this as any,
            // 将数据根据类型分组
            data = groupBy(v, "type");
        if (!isEmpty(data)) {
            const { map, base } = data;
            // 添加底图
            me.addLayerGroup(base, "底图");
            // 添加数据图
            me.addLayerGroup(map, "数据图");
            // 创建底图分组组件
            const layerSwitcher = new LayerSwitcher({
                // startActive: true,
                reverse: true,
                groupSelectStyle: "group"
            });
            // 添加底图分组组件
            me.getMap().addControl(layerSwitcher);
        }
    }

    /**
     * 根据配置组生成底图组并添加到地图中
     *
     * @param {any}  list  配置组
     * @param {string}  title  组标题
     */
    addLayerGroup(list: any, title: string) {
        const me = this as any,
            // 底图组
            layerList: any = [];
        // 遍历配置组
        list.forEach((item: any) => {
            // 获取相关配置
            const { url, layers, ...layersParams } = item;
            const { layer }: any = me.createLayer(
                { type: "Tile", ...layersParams },
                {
                    url,
                    params: { layers }
                }
            ) as BaseLayerOptions;
            // 将生成的底图添加到底图组中
            layerList.push(layer);
        });
        // 生成底图组
        const maps = new LayerGroup({
            // 标题
            title: title,
            // 底图组数据
            layers: layerList
        } as GroupLayerOptions);
        // 添加到地图中
        me.getMap().addLayer(maps);
    }

    /**
     * 设置中心点
     *
     * @param {any}  v 中心点
     */
    setCenter(v: any) {
        this.getView().setCenter(v);
    }

    /**
     * 加载行政区划图层
     *
     * @param {string}  path 行政区划编码
     */
    addGeoLayer(path: string) {
        const me = this as any,
            basePath = path.substr(0, 2),
            { layer, source } = me.createLayer(
                {
                    style: ({ values_: data }: any) => {
                        const name = data.name;
                        return {
                            fill: {
                                color: `rgba(255,255,255,0.4)`
                            },
                            stroke: {
                                color: "#3399CC",
                                width: 1
                            },
                            text: {
                                font: "20px SourceHanSansCN",
                                text: name
                            }
                        };
                    }
                },
                {
                    // 行政区划编码前两位加0000组成父目录名称
                    url: `./static/geo/${basePath}0000/${path}.json`,
                    format: new GeoJSON()
                }
            );
        // 监听事件
        source.once("change", function () {
            // 数据加载完毕后居中地图
            if (source.getState() == "ready") {
                me.getView().fit(source.getExtent(), me.getMap().getSize());
            }
        });
        // 新增行政区划图层
        me.getMap().addLayer(layer);
        // 设置中心点，让图层先加载出来
        me.setCenter([0, 0]);
    }

    // 大数量点
    @Prop({
        default: function () {
            return [];
        }
    })
    pointsData!: any;
    // 监听数据
    @Watch("pointsData", { immediate: true })
    /**
     * @description
     * @param {any} v: any
     */
    updatedPointsData(v: any) {
        const me = this as any;
        if (!isEmpty(v)) {
            me.$nextTick(() => {
                me.addPoints(v);
            });
        }
    }
    // 坐标点是否Base64数据
    @Prop({
        default: true
    })
    isBase64Points!: boolean;

    // 经度字段名称
    @Prop({
        default: "longitude"
    })
    lonName!: string;
    // 纬度字段名称
    @Prop({
        default: "latitude"
    })
    latName!: boolean;
    // 数量点图层配置
    @Prop({
        default: "longitude"
    })
    pointsLayerConfig: any;

    // 数量点图层
    pointsLayer: any;

    // 新增数量点图层
    addPointsLayer() {
        const me = this as any,
            { layer } = me.createLayer(me.pointsLayerConfig);
        me.pointsLayer = layer;
        me.getMap().addLayer(layer);
        return layer;
    }
    // 获取数量点图层
    getPointsLayer() {
        const me = this as any;
        let layer = me.pointsLayer;
        if (!layer) {
            layer = me.addPointsLayer();
        }
        return layer;
    }
    /**
     * 把地图点数据集合，添加到图层地图显示。
     * @param layerName 图层名称
     * @param iconArr   地图点数据集合
     */
    addPoints(items: any) {
        const me = this as any,
            { isBase64Points, lonName, latName } = me,
            list: any = [];

        items.forEach((item: any) => {
            const feature = me.createPointByData(item, {
                isBase64Points,
                lonName,
                latName
            });
            list.push(feature);
        });
        const layer = this.getPointsLayer(),
            source = layer.getSource();
        source.addFeatures(list);
    }

    /**
     * 根据数据创建一个点
     * @param data 数据
     * @param {lonName} 经度字段名称
     * @param {latName} 纬度字段名称
     * @param {isBase64Points} 坐标点是否Base64数据
     */
    createPointByData(data: any, { lonName, latName, isBase64Points }: any) {
        let lon = get(data, lonName),
            lat = get(data, latName);
        if (isBase64Points) {
            lon = (Base64.decode(lon) as any) * 1 - 1;
            lat = (Base64.decode(lat) as any) * 1 + 1;
        }
        return this.createPoint(lon, lat, { data });
    }

    /**
     * 创建一个点
     * @param lon 经纬度
     * @param lat
     * @param option 其他参数
     */
    createPoint(lon: any, lat: any, data: any) {
        const defaultOption = {
            geometry: new OlGeomPoint(this.transform([lon, lat])),
            ...data
        };
        return new OlFeature(defaultOption);
    }

    // 根据参数生成配置
    createStyle({
        fill,
        image,
        stroke,
        text,
        backgroundFill,
        backgroundStroke,
        ...param
    }: any = {}) {
        const me = this as any,
            data = me.clearObject({
                fill: me.getFill(fill),
                image: me.getImg(image),
                stroke: me.getStroke(stroke),
                text: me.getText(text),
                backgroundFill: me.getFill(backgroundFill),
                backgroundStroke: me.getStroke(backgroundStroke),
                ...param
            });
        // console.log(data);
        return data;
    }

    // 获取样式对象
    getStyle(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_Style-Style.html
        return new Style(this.createStyle(param));
    }

    // 获取边框对象
    getStroke(param: any) {
        if (isPlainObject(param)) {
            return new Stroke(param);
        }
        return param;
    }
    // 获取填充对象
    getFill(param: any) {
        if (isPlainObject(param)) {
            return new Fill(param);
        }
        return param;
    }
    // 获取文字对象
    getText(param: any) {
        if (isPlainObject(param)) {
            return new Text(this.createStyle(param));
        }
        return param;
    }

    // 获取图片对象
    getImg({ type, ...param }: any = {}) {
        const me = this as any;
        if (me.isEmpty(param)) {
            return null;
        }
        let img;
        switch (type) {
            case "regularShape":
                // 获取正方形
                img = me.getRegularShape(param);
                break;
            case "icon":
                // 获取图标
                img = me.getIcon(param);
                break;
            default:
                // 默认获取圆形
                img = me.getCircle(param);
                break;
        }
        return img;
    }
    // 获取圆形
    getCircle(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_Circle-CircleStyle.html
        return new Circle(this.createStyle(param));
    }
    // 获取正方形
    getRegularShape(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_RegularShape-RegularShape.html
        return new RegularShape(this.createStyle(param));
    }
    // 获取图标
    getIcon(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_Icon-Icon.html
        return new Icon(this.createStyle(param));
    }

    /**
     * 判断是否为空对象，空字符串，null
     * {},[],'',null会返回true
     * {a:''}这种也会返回true
     * @param {*} v
     * @returns
     */
    isEmpty(v: any) {
        if (isNumber(v)) {
            // 只要是数字就不算空
            return false;
        } else if (isPlainObject(v)) {
            // 如果是obj类型，清除掉里面的空数据
            v = this.clearObject(v);
        }
        return isEmpty(v);
    }

    // 清楚对象中空数据
    clearObject(o: any) {
        const me = this as any;
        return pickBy(o, (item: any) => {
            return !me.isEmpty(item);
        });
    }
    // #region  图层管理
    /**
     * 创建图层->初始化配置->设置数据->添加到地图中
     *
     * @param {*} [{ name 图层名称, type 图层类型, ...params 图层参数}={}]
     * @param {*} [{ data: any = [] 图层数据, ...sourceParams 数据参数 }={}]
     * @param {*} [options={}] 图层数据配置
     * @memberof mixinRoute
     */
    loadLayer(
        layerParams: any = {},
        sourceParams: any = {},
        options = {},
        on: any = {}
    ) {
        const me = this as any,
            { name } = layerParams;
        // 根据图层名称获取图层
        let layer: any = me.getLayer(name);
        if (!layer) {
            // 如果图层不存在，创建图层
            layer = me.createLayer(layerParams, sourceParams, options, on);
            // 添加图层
            me.getMap().addLayer(layer);
        } else {
            // const { data = [] } = sourceParams;
            // // 设置数据
            // layer.setData(data);
        }
    }
    /**
     * 根据配置生成自定义底图
     *
     * @param {any}  layersParams  [{ name 图层名称, type 图层类型, ...params 图层参数}={}]
     * @param {any}  sourceParams  [{ data: any = [] 图层数据, ...sourceParams 数据参数 }={}]
     * @param {string}  type = "Tile"  底图类型 Tile/Image
     */
    createLayer({ name, type, ...layersParams }: any = {}, sourceParams: any) {
        let layer: any, source;
        const { style } = layersParams;
        if (style) {
            // 如果style是一个方法
            if (isFunction(style)) {
                // 这个方法返回的是一个配置
                layersParams.style = (data: any) => {
                    // 重新处理以便通过配置返回样式
                    return this.getStyle(style(data));
                };
            } else {
                layersParams.style = this.getStyle(style);
            }
        }

        // 根据底图类型生成对应的底图和数据源对象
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
                layer = new VectorLayer(layersParams);
                source = new VectorSource(sourceParams);
                break;
        }
        if (name) {
            layer.name = name;
        }
        // 底图设值数据源
        layer.setSource(source);
        // 返回底图对象
        return { layer, source };
    }
    /**
     * 根据名称获取指定图层
     *
     * @param {string} name 图层名称
     * @memberof mixinRoute
     */
    getLayer(name: string) {
        const layers = this.getMap().getLayers().getArray();
        for (let i = 0; i < layers.length; i++) {
            const item = layers[i];
            if (name === item.name) {
                return item;
            }
        }
        return null;
    }
    // #endregion
}
</script>
<style scoped lang="scss">
@mixin mask-size($size...) {
    mask-size: $size;
}
@mixin mask-bg($size, $position: center) {
    @include mask-size($size);
    mask-repeat: no-repeat;
    mask-position: $position;
}
/deep/.ol-viewport {
    // 切换图层组件样式
    .layer-switcher {
        li {
            input[type="checkbox"] {
                top: 0.35em;
            }
            input[type="radio"] {
                top: 0.3em;
            }
        }
    }

    .ol-control-draw {
        left: 50%;
        button {
            display: inline-block;
        }
        .ico:before {
            @include mask-bg(contain);
            background-color: #fff;
            width: 15px;
            height: 15px;
            content: "";
            display: inline-block;
        }
        .ico-line:before {
            mask-image: url("ico/line.svg");
        }
        .ico-polygon:before {
            mask-image: url("ico/polygon.svg");
        }
        .ico-clear:before {
            mask-image: url("ico/clear.svg");
        }
    }

    .hidden {
        visibility: hidden;
    }

    .ol-tooltip {
        position: relative;
        background: rgba(0, 0, 0, 0.5);
        border-radius: 4px;
        color: white;
        padding: 4px 8px;
        opacity: 0.7;
        white-space: nowrap;
        font-size: 12px;
    }
    .ol-tooltip-measure {
        opacity: 1;
        font-weight: bold;
    }

    .ol-tooltip-measure,
    .ol-tooltip-static {
        &:before {
            border-top: 6px solid rgba(0, 0, 0, 0.5);
            border-right: 6px solid transparent;
            border-left: 6px solid transparent;
            content: "";
            position: absolute;
            bottom: -6px;
            margin-left: -7px;
            left: 50%;
        }
    }
    .ol-tooltip-static {
        background-color: #ffcc33;
        color: black;
        border: 1px solid white;
        &:before {
            border-top-color: #ffcc33;
        }
    }
}
</style>
