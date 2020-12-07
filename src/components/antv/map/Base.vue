<template
>
    <div class="map-container">
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch } from "vue-property-decorator";
import { isEmpty, keyBy } from "lodash";
import { Scene, PolygonLayer, LineLayer } from "@antv/l7";
import { Mapbox } from "@antv/l7-maps";
@Component({
    name: "ZbAntvMapBase"
})
export default class ZbAntvMapBase extends Vue {
    // 定义地图对象
    map: any = null;

    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;

    // 行政区划编码
    // 默认全国
    @Prop({ default: "100000" })
    areaCode!: string;

    // 默认中心点
    @Prop({
        default: function () {
            return [100, 30];
        }
    })
    center!: string;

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
            me.$nextTick(() => {
                me.superSetData({ geoData, data });
            });
        }
    }

    /**
     * @description
     */
    mounted() {
        // 延迟执行，避免布局出错
        setTimeout(() => {
            // 初始化地图
            this.superInitMap();
        }, 0);
    }

    scene: any = null;
    geoData: any = null;
    /**
     * 初始化地图
     * @description
     */
    superInitMap() {
        const me = this as any,
            scene = new Scene({
                id: me.$el,
                logoVisible: false,
                map: new Mapbox({
                    style: "blank",
                    center: me.center,
                    pitch: 0,
                    zoom: 3
                })
            }),
            path = me.areaCode,
            basePath = path.substr(0, 2);
        Promise.all([
            fetch(`./static/geo/${basePath}0000/${path}.json`).then((d) =>
                d.json()
            )
        ]).then(function onLoad([geoData]: any) {
            me.geoData = geoData;
            const layer = new LineLayer({
                zIndex: 2
            })
                .source(geoData)
                .size(0.2);
            scene.addLayer(layer);
        });
        me.scene = scene;
    }

    // 地图区块颜色处理
    @Prop()
    colors!: any;

    superSetData({ geoData, data }: any) {
        const me = this as any,
            flatData: any = keyBy(data, "code");
        // 数据绑定
        geoData.features = geoData.features.map((fe: any) => {
            fe.properties.data = flatData[fe.properties.adcode] || {};
            return fe;
        });
        const layer = new PolygonLayer({})
            .source(geoData)
            .scale("data", {
                type: "quantile"
            })
            .color("data", me.colors)
            .shape("fill")
            .style({
                opacity: 0.9
            });
        me.getScene().addLayer(layer);
    }

    getScene() {
        return this.scene;
    }
}
</script>
<style scoped>
.map-container {
    position: relative;
}
</style>