import { Component, Vue, Prop, Watch } from 'vue-property-decorator';
// geo模块
import GeoJSON from "ol/format/GeoJSON";
import { defaults } from "lodash"
@Component({
})
export class mixinGeo extends Vue {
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

    // 行政区划图层配置
    @Prop()
    readonly geo!: Object;
    // 默认配置
    defaultGeo: any = {
        fill: {
            color: `rgba(255,255,255,0.4)`
        },
        stroke: {
            color: "#3399CC",
            width: 1
        },
        text: {
        }
    }
    // 最终配置
    get finalGeo() {
        return defaults(this.geo, this.defaultGeo);
    }
    /**
     * 加载行政区划图层
     *
     * @param {string}  path 行政区划编码
     */
    addGeoLayer(path: string) {
        const me = this as any,
            basePath = path.substr(0, 2),
            style = me.finalGeo,
            { layer, source } = me.createLayer({
                style: ({ values_: data }: any) => {
                    style.text.text = data.name;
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
}
