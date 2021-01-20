import { Component, Vue, Watch, Prop } from 'vue-property-decorator';
import { defaults } from "lodash";
import { isEmpty } from "@/components/util";
@Component({
})
export class mixinPoint extends Vue {
    // 点图层配置
    @Prop({
        default: function () {
            return { zIndex: 6 }
        }
    })
    readonly pointsLayer!: Object;

    // 点数据配置
    @Prop()
    point!: any;
    // 默认配置
    defaultsPoint: Object = {
        // 数据源
        data: [],
        // 图层名称
        name: 'pointsLayer',
        // 坐标点是否Base64数据
        isBase64Points: true,
        // 字段映射配置
        fieldConfig: {
            // 经度字段名称
            lon: "longitude",
            // 纬度字段名称
            lat: "latitude"
        }
    };
    // 最终配置
    get finalPoint() {
        return defaults(this.point, this.defaultsPoint);
    }
    // 监听数据
    @Watch("finalPoint", { immediate: true })
    updatedFinalPoint(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            // 数据更新前清除点图层
            me.clearPointsLayer();
            if (!isEmpty(v)) {
                // 添加点数据
                me.addPoints(v);
            }
        });
    }

    /**
     * 添加点数据
     *
     * @param {*} {
     *  data 数据,
     *  name 图层名称,
     *  isBase64Points 坐标点是否Base64数据，
     *  fieldConfig 字段映射配置,
     *  style 点样式配置
     * }
     * @return {*}
     * @memberof mixinPoint
     */
    addPoints({ data, ...params }: any): any {
        if (isEmpty(data)) return;
        const me = this as any,
            list: any = [];
        data.forEach((item: any) => {
            const feature = me.createPointByData(item, params);
            list.push(feature);
        });
        me.loadLayer({ name: params.name, ...me.pointsLayer }, list);
    }

    /**
     * 清除点图层
     *
     * @memberof mixinModify
     */
    clearPointsLayer() {
        const me = this as any;
        me.removeLayerByName(me.finalPoint.name);
    }
}
