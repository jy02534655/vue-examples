<template>
    <div></div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch, Emit } from "vue-property-decorator";
import "ol/ol.css";
// 基础模块
import { Map, View } from "ol";

import { transform, transformExtent } from "ol/proj";

// geo模块
import GeoJSON from "ol/format/GeoJSON";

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

import {
    isEmpty,
    isNumber,
    pickBy,
    isPlainObject,
    defaults,
    get
} from "lodash";
import { mixinDraw } from "./mixin/Draw";
import { mixinModify } from "./mixin/Modify";
import { mixinFeature } from "./mixin/Feature";
import { mixinLayer } from "./mixin/Layer";
@Component({
    name: "ZbMapOpenlayers",
    mixins: [mixinDraw, mixinModify, mixinFeature, mixinLayer]
})
export default class ZbMapOpenlayers extends Vue {
    // #region  基础模块
    // 点击标注点抛出事件
    @Emit("pointclick") pointclick() {}

    // 地图配置
    @Prop()
    mapConfig!: any;

    // 定义地图对象
    map: any = null;
    /**
     * 获取地图对象
     * @returns {any}
     */
    getMap() {
        return this.map;
    }

    // 视图配置
    @Prop()
    readonly viewConfig!: Object;
    // 默认配置
    defaultsViewConfig: Object = {
        minZoom: 0,
        zoom: 12,
        maxZoom: 28
    };
    // 最终配置
    get finalViewConfig() {
        const me = this as any,
            params: any = me.viewConfig,
            extent = params.extent;
        if (extent) {
            // 设置地图范围
            params.extent = me.transformExtent(extent);
        }
        // 设值地图坐标系
        params.projection = me.projection;
        return defaults(params, me.defaultsViewConfig);
    }

    /**
     * 获取基础图层对象，用于管理地图的中心、分辨率和旋转等。
     * @returns {any}
     */
    getView() {
        return this.getMap().getView();
    }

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
        const me = this as any;
        // 保存并实例化地图实例
        const map = (me.map = new Map({
            // 在当前视图中直接绘制
            // 不使用id是为了避免id重复
            target: me.$el,
            view: new View(me.finalViewConfig),
            ...me.mapConfig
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

    // 默认中心点
    @Prop()
    center!: any;
    // 监听中心点数据
    @Watch("center", { immediate: true })
    /**
     * @description
     * @param {any} v: any
     */
    updatedCenter(v: any) {
        const me = this as any;
        if (v) {
            me.nextTickLoad(me.setCenter, me.transform(v));
        }
    }
    /**
     * 设置中心点
     *
     * @param {any}  v 中心点
     */
    setCenter(v: any) {
        this.getView().setCenter(v);
    }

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
    // #endregion

    // #region geo模块
    // geo行政区划
    @Prop()
    geoCode!: any;
    // 监听中心点数据
    @Watch("geoCode", { immediate: true })
    /**
     * @description
     * @param {any} v: any
     */
    updatedGeoCode(v: any) {
        const me = this as any;
        me.nextTickLoad(me.addGeoLayer, v);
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
    // #endregion

    // #region 点数据模块
    // 大数量点
    @Prop()
    pointsData!: any;
    // 监听数据
    @Watch("pointsData", { immediate: true })
    /**
     * @description
     * @param {any} v: any
     */
    updatedPointsData(v: any) {
        const me = this as any;
        me.nextTickLoad(me.addPoints, v);
    }

    // 点图层配置
    @Prop()
    readonly pointsLayer!: Object;
    // 默认配置
    defaultsPointsLayer: Object = {
        // 坐标点是否Base64数据
        isBase64Points: true,
        // 经度字段名称
        lonName: "longitude",
        // 纬度字段名称
        latName: "latitude"
    };
    // 最终配置
    get finalPointsLayer() {
        return defaults(this.pointsLayer, this.defaultsPointsLayer);
    }

    /**
     * 把地图点数据集合，添加到图层地图显示。
     * @param layerName 图层名称
     * @param iconArr   地图点数据集合
     */
    addPoints(items: any) {
        const me = this as any,
            {
                isBase64Points,
                lonName,
                latName,
                ...params
            } = me.finalPointsLayer,
            data: any = [];

        items.forEach((item: any) => {
            const feature = me.createPointByData(item, {
                isBase64Points,
                lonName,
                latName
            });
            data.push(feature);
        });
        me.loadLayer({ name: "pointsLayer", ...params }, { data });
    }

    // #endregion

    // #region 样式处理模块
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
    // #endregion

    // #region  帮助模块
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
     * 根据映射配置获取数据
     * 有一个字段无值则返回null
     * @param {*} data 原始数据
     * @param {*} config 映射配置
     */
    getDataByConfig(data: any, config: any) {
        const me = this,
            item: any = {};
        let is = true;
        for (const name in config) {
            // 根据映射配置获取值
            const value = get(data, [config[name]]);
            // 如果数据为空
            if (me.isEmpty(value)) {
                // 标识并跳出循环
                is = false;
                break;
            } else {
                item[name] = value;
            }
        }
        return is ? item : null;
    }
    /**
     * 视图绘制完成执行指定方法
     * 参数不能为空
     * @param {Function} fun 方法
     * @param {any} data 参数
     */
    nextTickLoad(fun: Function, data: any) {
        const me = this as any;
        if (!me.isEmpty(data)) {
            me.$nextTick(() => {
                fun(data);
            });
        }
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

    .ol-modify-layer {
        opacity: 0.5;
    }
}
</style>
