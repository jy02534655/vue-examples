import { Component, Vue, Prop, Watch } from 'vue-property-decorator';
// geo模块
import GeoJSON from "ol/format/GeoJSON";
import { defaultsDeep, set } from "lodash"
@Component({
})
export class mixinGeo extends Vue {
    // 行政区划编码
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

    // 行政区划图层样式配置
    @Prop()
    readonly geoStyle!: Object;
    // 默认配置
    defaultGeoStyle: any = {
        fill: {
            color: `rgba(255,255,255,0.4)`
        },
        stroke: {
            color: "#3399CC",
            width: 1
        }
    }
    // 最终配置
    get finalGeoStyle() {
        return defaultsDeep(this.geoStyle, this.defaultGeoStyle);
    }

    /**
     * 加载行政区划图层
     * 此方法并不会清空之前的图层
     *
     * @param {string}  path 行政区划编码,可用行政编码查询
     * https://datav.aliyun.com/tools/atlas/#&lat=30.332329214580188&lng=106.72278672066881&zoom=3.5
     */
    addGeoLayer(path: string) {
        const me = this as any,
            basePath = path.substr(0, 2),
            style = me.finalGeoStyle,
            { layer, source } = me.createLayer({
                name: 'geoLayer',
                style: ({ values_: data }: any) => {
                    // 设置行政区域名称
                    set(style, 'text.text', data.name);
                    return style;
                },
                source: {
                    // 行政区划编码前两位加0000组成父目录名称
                    url: `./static/geo/${basePath}0000/${path}.json`,
                    format: new GeoJSON()
                }
            });
        // 监听事件
        source.once("change", function () {
            // 数据加载完毕自动居中地图并放调整到合适大小
            if (source.getState() == "ready") {
                me.getView().fit(source.getExtent(), me.getMap().getSize());
            }
        });
        // 新增行政区划图层
        me.getMap().addLayer(layer);
        // 设置中心点，让图层先加载出来
        me.setCenter([0, 0]);
    }

    /**
     * 移除所有行政区划图
     *
     * @memberof mixinGeo
     */
    removeAllGeoLayer() {
        const me = this as any;
        me.removeLayerByName('geoLayer');
    }
}
