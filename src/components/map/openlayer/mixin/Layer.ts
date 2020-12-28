import { Component, Vue, Prop, Watch } from 'vue-property-decorator';
// 入场
import { Tile as TileLayer, Image as ImageLayer, Vector as VectorLayer } from "ol/layer";
// 数据源
import { TileWMS, ImageStatic, ImageWMS, Vector as VectorSource } from "ol/source"

// 底图分组
import LayerGroup from "ol/layer/Group";

// 分组动态切换模块
import "ol-layerswitcher/dist/ol-layerswitcher.css";
import LayerSwitcher from "ol-layerswitcher";
import { BaseLayerOptions, GroupLayerOptions } from "ol-layerswitcher";

import { groupBy, isEmpty, find, filter } from "lodash";
@Component({
})
export class mixinLayer extends Vue {
    // #region  基础图层
    // 基础图层配置
    @Prop()
    // 底图配置组
    // url:请求路径
    // params: 请求参数
    // type:  分组类型 base 底图 map 数据图
    // title: 标题
    // layertype: 底图类型 Tile 瓦片 Image 图片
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
    /**
     * 监听底图配置组
     */
    @Watch("layers", { immediate: true })
    updateLayers(v: any) {
        const me = this as any;
        me.nextTickLoad(me.addLayers, v);
    }

    // 底图数据字段映射配置
    @Prop({
        default: function () {
            return {
                url: "url",
                params: "params",
                type: 'type',
                title: 'title',
                layertype: "layertype"
            }
        }
    })
    readonly layersFieldConfig!: number;

    /**
     * 根据底图配置组添加底图
     * @param {any} v: any 配置组数据，同layers配置
     */
    addLayers(v: any) {
        const me = this as any,
            fieldConfig = me.layersFieldConfig,
            list: any = [];
        // 根据字段映射配置读取数据
        v.forEach((item: any) => {
            item = me.getDataByConfig(item, fieldConfig);
            if (item) {
                list.push(item);
            }
        })
        // 将数据根据类型分组
        const data = groupBy(list, "type");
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
        if (isEmpty(list)) return;
        const me = this as any,
            // 底图组
            layerList: any = [];
        // 遍历配置组
        list.forEach((item: any) => {
            // 获取相关配置
            const { url, layertype, params, ...layersParams } = item,
                { layer }: any = me.createLayer(
                    {
                        layerType: layertype,
                        ...layersParams,
                        source: {
                            url,
                            params: params
                        }
                    }
                ) as BaseLayerOptions;
            // 将生成的底图添加到底图组中
            layerList.push(layer);
        });
        // 生成底图组
        const maps:any = new LayerGroup({
            // 标题
            title: title,
            // 底图组数据
            layers: layerList
        } as GroupLayerOptions);
        // 新增标识，移除地图时使用
        maps.name = 'baseLayer';
        // 添加到地图中
        me.getMap().addLayer(maps);
    }

    /**
     * 移除所有底图（通过layers配置和addLayers方法添加的底图）
     * 注意底图插件本身不会被删除
     *
     * @memberof mixinLayer
     */
    removeAllBaselayer() {
        const me = this as any;
        me.removeLayerByName('baseLayer');
    }

    // #endregion

    /**
     * 创建图层->添加图层->添加特性对象
     *
     * @param {*} {
     * name 图层名称,
     * layerType 图层类型 默认为普通图层
     * style 图层样式,具体用法见Style模块
     * source 数据源配置
     *  ...params 图层配置
     * } params
     * @param {*} features 特性对象集合
     * @memberof mixinLayer
     */
    loadLayer(params: any, features: any) {
        const me = this as any,
            layer = me.addLayer(params),
            source = layer.getSource();
        source.addFeatures(features);
    }

    /**
     * 创建图层->添加图层
     *
     * @param {*} {
     * name 图层名称
     * layerType 图层类型 默认为普通图层
     * style 图层样式,具体用法见Style模块
     * source 数据源配置
     *  ...params 图层配置
     * } params
     * @param {boolean} [isMultiple=false] 是否支持重名
     * 假如需要添加多张静态底图时允许重名
     * @return {*}  底图对象
     * @memberof mixinLayer
     */
    addLayer(params: any = {}, isMultiple: boolean = false): any {
        const me = this as any,
            { name } = params;
        // 根据图层名称获取图层
        // 如果支持重名不获取
        let layer: any = isMultiple ? false : me.getLayer(name);
        if (!layer) {
            // 如果图层不存在，创建图层
            layer = me.createLayer(params).layer;
            // 添加图层
            me.getMap().addLayer(layer);
        }
        return layer;
    }

    /**
     * 创建图层
     *
     * @param {*} {
     * name 图层名称
     *
     *
     * layerType 图层类型 默认为普通图层
     *
     * Tile:
     * 图层对应 ol/layer/Tile
     * https://openlayers.org/en/latest/apidoc/module-ol_layer_Tile-TileLayer.html
     * 数据源对应 ol/source/Tile
     * https://openlayers.org/en/latest/apidoc/module-ol_source_Tile-TileSource.html
     *
     * Image
     * 图层对应 ol/layer/Image
     * https://openlayers.org/en/latest/apidoc/module-ol_layer_Image-ImageLayer.html
     * 数据源对应 ol/source/Image
     * https://openlayers.org/en/latest/apidoc/module-ol_source_Image-ImageSource.html
     *
     * ImageStatic
     * 图层对应 ol/layer/Image
     * https://openlayers.org/en/latest/apidoc/module-ol_layer_Image-ImageLayer.html
     * 数据源对应 ol/source/ImageStatic
     * https://openlayers.org/en/latest/apidoc/module-ol_source_ImageStatic-Static.html
     *
     * 普通图层
     * 图层对应 ol/layer/Vector
     * https://openlayers.org/en/latest/apidoc/module-ol_layer_Vector-VectorLayer.html
     * 数据源对应 ol/source/Vector
     * https://openlayers.org/en/latest/apidoc/module-ol_source_Vector-VectorSource.html
     *
     *
     * style 图层样式,具体用法见Style模块
     * source 数据源配置
     *  ...params 图层配置
     * } params
     * @param {boolean} [isMultiple=false] 是否支持重名
     * @return {*}  底图与底图数据对象 { layer, source }
     * @memberof mixinLayer
     */
    createLayer(
        { name, layerType, style, source, ...params }: any
    ): any {
        let layer: any, layerSource;
        if (style) {
            const me = this as any;
            params.style = me.getStyle(style);
        }
        // 根据底图类型生成对应的底图和数据源对象
        switch (layerType) {
            case "Tile":
                layer = new TileLayer(params);
                layerSource = new TileWMS(source);
                break;
            case "Image":
                layer = new ImageLayer(params);
                layerSource = new ImageWMS(source);
                break;
            case "ImageStatic":
                layer = new ImageLayer(params);
                layerSource = new ImageStatic(source);
                break;
            default:
                layer = new VectorLayer(params);
                layerSource = new VectorSource(source);
                break;
        }
        // 设值图层名称
        if (name) {
            layer.name = name;
        }
        // 底图设值数据源
        layer.setSource(layerSource);
        // 返回底图对象
        return { layer, source: layerSource };
    }

    /**
     * 根据名称获取指定图层
     *
     * @param {string} name 图层名称
     * @return {*} 图层对象
     * @memberof mixinLayer
     */
    getLayer(name: string): any {
        const me = this as any,
            // 获取当前所以图层
            layers = me.getAllLayers();
        // console.log(find(layers, { name }))
        // 根据名称获取图层
        return find(layers, { name });
    }

    /**
     * 根据名称移除图层
     *
     * @param {string} name 图层名称
     * @memberof mixinLayer
     */
    removeLayerByName(name: string) {
        this.removeLayer({ name })
    }

    /**
     * 根据特征移除图层
     *
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @memberof mixinLayer
     */
    removeLayer(predicate: any) {
        const me = this as any,
            // 根据特征获取图层集合
            list = me.getLayers(predicate);
        list.forEach((layer: any) => {
            // 移除图层
            me.getMap().removeLayer(layer);
        })
    }

    /**
     * 根据特征获取图层集合
     *
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @return {*} 图层集合
     * @memberof mixinFeature
     */
    getLayers(predicate: any): any {
        const me = this as any,
            // 获取当前所以图层
            layers = me.getAllLayers();
        // 根据名称获取图层
        return filter(layers, predicate);
    }

    /**
     * 获取所有图层
     *
     * @return {*} 图层集合
     * @memberof mixinLayer
     */
    getAllLayers(): any {
        const me = this as any;
        // 获取所有图层
        return me.getMap().getLayers().getArray();
    }

    /**
     *获取图层数据源
     *
     * @param {string} name 图层名称
     * @return {*} 图层数据源对象
     * @memberof mixinFeature
     */
    getLayerSource(name: string): any {
        return this.getLayer(name).getSource();
    }
}
