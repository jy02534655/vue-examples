<template>
    <div></div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch, Emit } from "vue-property-decorator";
// 基础样式
import "ol/ol.css";
// 基础模块
import { Map, View } from "ol";
// 帮助方法
import { transform, transformExtent } from "ol/proj";
import {
    isEmpty,
    isNumber,
    pickBy,
    isPlainObject,
    defaults,
    get
} from "lodash";
// 绘制模块
import { mixinDraw } from "./mixin/Draw";
// 安全射界模块
import { mixinModify } from "./mixin/Modify";
// 几何对象模块
import { mixinFeature } from "./mixin/Feature";
// 图层模块
import { mixinLayer } from "./mixin/Layer";
// 样式处理模块
import { mixinStyle } from "./mixin/Style";
// 点模块
import { mixinPoint } from "./mixin/Point";
// 覆盖物模块
import { mixinOverlay } from "./mixin/Overlay";
// 静态底图模块
import { mixinImageStatic } from "./mixin/ImageStatic";
// geo行政区划模块
import { mixinGeo } from "./mixin/Geo";
// 交互扩展模块
import { mixinInteraction } from "./mixin/Interaction";
@Component({
    name: "ZbMapOpenlayers",
    mixins: [
        mixinDraw,
        mixinModify,
        mixinFeature,
        mixinLayer,
        mixinStyle,
        mixinPoint,
        mixinOverlay,
        mixinImageStatic,
        mixinGeo,
        mixinInteraction
    ]
})
export default class ZbMapOpenlayers extends Vue {
    // #region  基础模块
    // 点击标注点抛出事件
    @Emit("pointclick") pointclick() {}

    // openlayer-map配置,请勿配置target与view配置,具体可用配置
    // https://openlayers.org/en/latest/apidoc/module-ol_Map-Map.html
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

    /**
     * 获取基础图层对象，用于管理地图的中心、分辨率和旋转等。
     * @returns {any}
     */
    getView() {
        return this.getMap().getView();
    }

    // openlayer-view配置,具体可用配置
    // https://openlayers.org/en/latest/apidoc/module-ol_View-View.html
    @Prop()
    readonly view!: Object;
    // 默认配置
    defaultsView: Object = {
        // 默认坐标系配置
        // 有EPSG:4326和EPSG:3857
        // 如无必要请勿修改
        projection: "EPSG:4326",
        minZoom: 0,
        zoom: 12,
        maxZoom: 28
    };
    // 最终配置
    get finalView() {
        return defaults(this.view, this.defaultsView);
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
            view: new View(me.finalView),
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
                    evt,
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
            data = feature.data;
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
            me.nextTickLoad(me.setCenter, v);
            // me.nextTickLoad(me.setCenter, me.transform(v));
        }
    }

    /**
     * 设置中心点,同center配置
     *
     * @param {any}  v 中心点
     */
    setCenter(v: any) {
        this.getView().setCenter(v);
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

    // 清除对象中空数据
    clearObject(o: any) {
        const me = this as any;
        return pickBy(o, (item: any) => {
            return !me.isEmpty(item);
        });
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

    // #region  预留模块(暂未使用)
    // 默认坐标系配置
    // 有EPSG:4326和EPSG:3857
    // 暂未使用
    @Prop({
        default: "EPSG:4326"
    })
    projection!: string;

    // 数据源坐标系
    // 无值则不会转换
    // 暂未使用
    @Prop()
    sourceProjection!: string;
    /**
     *  根据配置转换坐标
     *  暂未使用
     * @param {any} coordinate: any 待转化坐标
     */
    transform(coordinate: any) {
        return this.transformFun(coordinate, transform);
    }
    /**
     *  转换范围坐标
     *  暂未使用
     * @param {any} coordinate: any 待转化坐标范围
     */
    transformExtent(coordinate: any) {
        return this.transformFun(coordinate, transformExtent);
    }
    /**
     *  根据方法转换坐标
     *  暂未使用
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
        .ico-circle:before {
            mask-image: url("ico/circle.svg");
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
