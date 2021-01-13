<template
>
    <div class="map-container"></div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch, Emit } from "vue-property-decorator";
import { isEmpty, keyBy, assign, defaults, isArray, get, set } from "lodash";
import { Base64 } from "js-base64";
import { Scene, PolygonLayer, LineLayer, PointLayer } from "@antv/l7";
import { Mapbox } from "@antv/l7-maps";
import { mixinPoints } from "./mixin/Points";
import { mixinRoute } from "./mixin/Route";
@Component({
    name: "ZbAntvMapBase",
    mixins: [mixinPoints, mixinRoute]
})
export default class ZbAntvMapBase extends Vue {
    // #region 基础模块
    // 地图是否可以拖动
    @Prop({
        default: false
    })
    dragEnable!: Boolean;

    // 行政区划编码
    // 默认全国
    @Prop({ default: "100000" })
    areaCode!: string;

    // geo数据
    geoData: any = null;
    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;

    get bigData() {
        return {
            geoData: this.geoData,
            data: this.data
        };
    }
    // 监听数据源变化，实时设值数据
    @Watch("bigData", { immediate: true })
    updatedData({ geoData, data }: any) {
        const me = this as any;
        if (!isEmpty(data) && !isEmpty(geoData)) {
            me.addGeoPolygonLayer({ geoData, data });
        }
    }

    /**
     * @description
     */
    mounted() {
        // 延迟执行，避免布局错乱
        // 可能有避免性能损耗的作用
        // 按F12开启调试模式时，会有性能问题，关闭后正常
        setTimeout(() => {
            // 初始化地图
            this.superInitMap();
        }, 20);
    }

    /**
     * 初始化地图
     * @description
     */
    superInitMap() {
        const me = this as any;
        // 加载基础地图
        me.addScene();
        // 加载附属地图
        me.addAttachScene();
    }
    // #endregion

    // #region 基础地图
    // 地图对象
    scene: any = null;
    // 标识是否初始化完毕
    isLoaded: boolean = false;
    // 获取地图对象
    getScene() {
        return this.scene;
    }
    // 图片数据
    @Prop({
        default: function () {
            return [];
        }
    })
    imgData!: any;
    // 图层样式
    @Prop()
    readonly sceneConfig!: Object;
    // 默认配置
    defaultsSceneConfig: Object = {
        center: [106.368652, 37.93866],
        zoom: 3,
        minZoom: 0,
        maxZoom: 24
    };
    // 最终配置
    get finalSceneConfig() {
        return defaults(this.sceneConfig, this.defaultsSceneConfig);
    }
    // 加载基础地图
    addScene() {
        const me = this as any,
            scene = me.createScen(me.$el, me.finalSceneConfig);
        scene.setMapStatus({ dragEnable: me.dragEnable });
        // 地图加载完毕才进行添加图层，避免出现性能问题
        scene.on("loaded", () => {
            // 标识地图加载完毕
            me.isLoaded = true;
            me.scene = scene;
            // 加载geo数据
            me.loadGeo();
            // 添加自定义图片
            me.addImg(me.imgData);
        });
    }

    // 加载geo数据
    loadGeo() {
        const me = this as any,
            // 获取当前行政区划编码
            path = me.areaCode,
            // 根据行政区划编码获取
            basePath = path.substr(0, 2);
        // 加载geo数据
        Promise.all([
            // 行政区划编码前两位加0000组成父目录名称
            fetch(`./static/geo/${basePath}0000/${path}.json`).then((d) =>
                d.json()
            )
        ]).then(function onLoad([geoData]: any) {
            // 保存geo数据
            me.geoData = geoData;
            me.addGeoLineLayer(geoData);
            me.addGeoPointLayer(geoData);
        });
    }
    // #endregion

    // #region 附属地图
    // 地图对象
    attachScene: any = null;
    // 图层样式
    @Prop()
    readonly attachConfig!: Object;
    // 默认配置
    defaultsAttachConfig: Object = {
        center: [113.60540108435657, 12.833692637803168],
        pitch: 0,
        zoom: 3,
        minZoom: 3,
        maxZoom: 3,
        rotateEnable: false,
        interactive: false,
        style: {
            position: "absolute",
            height: "239px",
            width: "191px",
            right: "50px",
            bottom: "20px",
            border: "1px solid #18669F"
        }
    };
    // 最终配置
    get finalAttachConfig() {
        return defaults(this.attachConfig, this.defaultsAttachConfig);
    }
    // 加载附属地图
    addAttachScene() {
        const me = this as any;
        if (me.areaCode == "100000") {
            // 如果是全国地图
            // 创建附属图层容器
            const attachMapContainer = document.createElement("div"),
                { style, ...params } = me.finalAttachConfig;
            // 设值样式
            assign(attachMapContainer.style, style);
            // 添加附属图层到父容器中
            me.$el.parentElement.append(attachMapContainer);
            // 创建附属地图
            const scene = me.createScen(attachMapContainer, params);
            // 地图加载完毕才进行添加图层，避免出现性能问题
            scene.on("loaded", () => {
                // 标识地图加载完毕
                me.attachScene = scene;
            });
        }
    }
    // #endregion

    /**
     * 创建地图对象
     * @param {any} el 容器dom
     * @param {any} params 配置
     */
    createScen(el: any, params: any) {
        return new Scene({
            id: el,
            logoVisible: false,
            map: new Mapbox({
                style: "blank",
                ...params
            })
        });
    }

    /**
     * 添加点位图片
     *
     * @param {*} v 图片
     * @memberof mixinRoute
     */
    addImg(v: any) {
        const me = this as any,
            scene = me.getScene();
        v.forEach(([id, url]: any) => {
            // 向地图中添加图片
            scene.addImage(id, url);
        });
    }
    // #endregion

    // #region geo文字图层
    // 图层配置
    @Prop()
    readonly geoLable!: Object;
    // 默认配置
    defaultsGeoLable: Object = {
        size: 12,
        color: "#C9F4FF",
        shape: ["name", "text"]
    };
    // 最终配置
    get finalGeoLable() {
        return defaults(this.geoLable, this.defaultsGeoLable);
    }
    // 添加文字图层
    addGeoPointLayer(data: any) {
        // 创建文字图层
        const me = this as any;
        me.loadLayer(
            { name: "geoLableLayer", zIndex: 5 },
            {
                data
            },
            me.finalGeoLable
        );
    }
    // #endregion

    // #region geo区划线图层
    // 图层配置
    @Prop()
    readonly geoLine!: Object;
    // 默认配置
    defaultsGeoLine: Object = {
        size: 0.2,
        color: "#C9F4FF"
    };
    // 最终配置
    get finalGeoLine() {
        return defaults(this.geoLine, this.defaultsGeoLine);
    }
    // 添加区划线图层
    addGeoLineLayer(data: any) {
        const me = this as any;
        me.loadLayer(
            {
                name: "geoLineLayer",
                type: "line",
                zIndex: 5
            },
            {
                data
            },
            me.finalGeoLine
        );
        // 添加附属图层，如果有的话
        me.loadLayer(
            {
                name: "attachGeoLineLayer",
                sceneName: "attachScene",
                type: "line",
                zIndex: 5
            },
            {
                data
            },
            me.finalGeoLine
        );
    }
    // #endregion

    // #region geo区块图层
    // 点击图层触发方法
    @Emit("areaClick") areaClick() {}
    // 图层所有鼠标事件未拾取到
    @Emit("areaUnpick") areaUnpick() {}

    // 地图区块颜色处理
    @Prop()
    color!: any;

    // 图层配置
    @Prop()
    readonly geoPolygon!: Object;
    // 默认配置
    defaultsGeoPolygon: Object = {
        scale: [
            "data",
            {
                type: "quantile"
            }
        ],
        // 鼠标划过高亮
        active: true,
        shape: "fill",
        style: {
            opacity: 0.9
        }
    };
    // 最终配置
    get finalGeoPolygon() {
        const me = this as any,
            params: any = me.defaultsGeoPolygon,
            color = me.color;
        if (color) {
            params.color = ["data", color];
        }
        return defaults(me.geoPolygon, params);
    }

    // geo区块数据区域字段名称
    @Prop({ default: "code" })
    readonly areaDataCodeName!: Object;
    /**
     * 添加geo区块图层->设值区块数据
     *
     * @param {*} [{ geoData geo数据, data 区块数据}={}]
     * @memberof mixinRoute
     */
    addGeoPolygonLayer({ geoData, data }: any) {
        const me = this as any,
            codeName = me.areaDataCodeName,
            flatData: any = keyBy(data, codeName);
        // 数据绑定
        // 将geo数据和具体数据绑定
        geoData.features = geoData.features.map((fe: any) => {
            // 根据adcode字段来绑定数据
            fe.properties.data = flatData[fe.properties.adcode] || {};
            return fe;
        });
        // 创建一个颜色图层
        me.loadLayer(
            { type: "polygon", name: "geoPolygonLayer" },
            {
                data: geoData
            },
            me.finalGeoPolygon,
            {
                click: (ev: any) => {
                    me.areaClick(ev);
                },
                unpick: (ev: any) => {
                    me.areaUnpick(ev);
                }
            }
        );
        // 加载附属图层，如果有的话
        me.loadLayer(
            {
                type: "polygon",
                sceneName: "attachScene",
                name: "attachGeoPolygonLayer"
            },
            {
                data: geoData
            },
            me.finalGeoPolygon
        );
    }
    // #endregion

    // #region 图层模块
    /**
     * 向地图中添加图层
     * @param {any} layer 待添加图层
     * @param {string} sceneName 地图名称
     */
    addLayer(layer: any, sceneName: string = "scene") {
        const me = this as any,
            scene = me[sceneName];
        // console.log(scene);
        scene && scene.addLayer(layer);
    }

    /**
     * 设值图层数据
     * @param {any} name 图层名称
     * @param {string} data 图层数据
     */
    setLayerData(name: string, data = []) {
        this.loadLayer({ name }, { data });
    }
    /**
     * 根据名称获取指定图层
     * @param {any} name 图层名称
     * @param {string} data 图层数据
     */
    getLayer(name: string, sceneName: string) {
        const me = this as any;
        return me[sceneName].getLayerByName(name);
    }
    /**
     * 创建图层->初始化配置->设置数据->添加到地图中
     *
     * @param {*} [{ name 图层名称,sceneName 图层容器名称, type 图层类型, ...params 图层参数}={}]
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
            { name, sceneName = "scene" } = layerParams,
            scene = me[sceneName];
        if (scene) {
            // 根据图层名称获取图层
            let layer: any = me.getLayer(name, sceneName);
            if (!layer) {
                // 如果图层不存在，创建图层
                layer = me.createLayer(layerParams, sourceParams, options, on);
                // 添加图层
                me.addLayer(layer, sceneName);
            } else {
                const { data = [] } = sourceParams;
                // 设置数据
                layer.setData(data);
            }
        }
    }
    /**
     * 创建图层->初始化配置->设置数据
     *
     * @param {*} [{  type 图层类型, ...params 图层参数}={}]
     * @param {*} [{ data: any = [] 图层数据, ...sourceParams 数据参数 }={}]
     * @param {*} [options={}] 图层数据配置
     * @memberof mixinRoute
     */
    createLayer(
        { type, ...params }: any = {},
        { data = [], ...sourceParams }: any = {},
        options = {},
        on: any = {}
    ) {
        const me = this as any;
        let layer: any;
        // 如果图层不存在则创建图层
        switch (type) {
            case "polygon":
                // 线图层
                layer = new PolygonLayer(params);
                break;
            case "line":
                // 线图层
                layer = new LineLayer(params);
                break;
            default:
                // 默认是点图层
                layer = new PointLayer(params);
                break;
        }
        // 初始化数据
        layer.source(data, sourceParams);
        // 初始化数据配置
        me.initLayer(layer, options);
        // 绑定事件
        for (const key in on) {
            layer.on(key, on[key]);
        }
        return layer;
    }
    /**
     * 初始化图层数据配置
     * @param {any} layer 图层对象
     * @param {any} options 图层数据配置
     */
    initLayer(layer: any, options: any = {}) {
        // 遍历图层配置
        for (const key in options) {
            // 获取配置
            const data = options[key];
            if (isArray(data)) {
                // 如果配置是数组
                // 如shape:["name", "text"]
                // 转换为shape("name", "text")
                // 第二个参数可以是方法
                const [field, value] = data;
                layer[key](field, value);
            } else {
                // 普通模式调用
                layer[key](data);
            }
        }
    }
    // #endregion

    /**
     * 将Base64坐标点转换为正常坐标
     * @param {any} item 数据
     * @param {string} lonName 经度字段名称
     * @param {string} latName 纬度字段名称
     */
    transformBase64Points(
        item: any,
        lonName = "longitude",
        latName = "latitude"
    ) {
        const lon = (Base64.decode(get(item, lonName)) as any) * 1 - 1,
            lat = (Base64.decode(get(item, latName)) as any) * 1 + 1;
        set(item, lonName, lon);
        set(item, latName, lat);
    }
}
</script>
<style scoped lang="scss">
.map-container {
    position: relative;
}
</style>