import { Component, Vue, Watch, Prop } from 'vue-property-decorator';
import { defaults, isEmpty } from "lodash";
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

    // 点数据
    @Prop()
    point!: any;
    // 默认配置
    defaultsPoint: Object = {
        data: [],
        name: 'pointsLayer',
        // 坐标点是否Base64数据
        isBase64Points: true,
        // 经度字段名称
        lonName: "longitude",
        // 纬度字段名称
        latName: "latitude"
    };
    // 最终配置
    get finalPoint() {
        return defaults(this.point, this.defaultsPoint);
    }
    // 监听数据
    @Watch("finalPoint", { immediate: true })
    updatedFinalPoint(v: any) {
        const me = this as any;
        me.nextTickLoad(me.addPoints, v);
    }
    /**
     * 添加点数据
     *
     * @param {*} { data 数据, ...params 其他参数 }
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
        me.loadLayer({ name: 'pointsLayer', ...me.pointsLayer }, list);
    }

}
