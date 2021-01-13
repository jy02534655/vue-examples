import { Component, Vue, Prop, Emit, Watch } from 'vue-property-decorator';
import { isEmpty, defaults } from "lodash";
@Component({
})
export class mixinPoints extends Vue {
    // 点击标点方法
    @Emit("pointsClick") pointsClick() { }
    // 大数量点
    @Prop({
        default: function () {
            return [];
        }
    })
    pointsData!: any;
    get bigPointsData() {
        const me = this as any;
        return {
            isLoaded: me.isLoaded,
            data: me.pointsData
        };
    }
    /**
     * 监听数据变化，数据存在并且地图初始化完毕才处理逻辑
     *
     * @param {*} { data 数据, isLoaded 地图是否初始化}
     * @memberof mixinPoints
     */
    @Watch("bigPointsData", { immediate: true })

    updatedPointsData({ data, isLoaded }: any) {
        // const me = this as any;
        // if (isLoaded && !isEmpty(data)) {
        //     me.addPoints(data);
        // }
    }

    // 附属图层样式
    @Prop()
    readonly points!: Object;
    // 默认配置
    defaultsPoints: Object = {
        // 坐标点是否Base64数据
        isBase64Points: true,
        // 经度字段名称
        lonName: 'longitude',
        // 纬度字段名称
        latName: 'latitude',
        shape: 'circle',
        size: 2,
        active: true,
        color: '#FF0000',
        style: {
            opacity: 1.0
        }
    };
    // 最终配置
    get finalPoints() {
        return defaults(this.points, this.defaultsPoints);
    }

    /**
     * 把地图点数据集合，添加到图层地图显示。
     * @param layerName 图层名称
     * @param iconArr   地图点数据集合
     */
    addPoints(data: any) {
        const me = this as any,
            { isBase64Points, lonName, latName, ...params } = me.finalPoints;
        // 如果左边数据是加密Base64数据
        if (isBase64Points) {
            // 遍历处理数据
            data.forEach((item: any) => {
                // 转换坐标数据并重新赋值
                me.transformBase64Points(item, lonName, latName);
            });
        }
        // 加载图层与数据
        me.loadLayer({ name: 'pointsLayer', zIndex: 4 }, {
            data,
            parser: {
                type: 'json',
                x: lonName,
                y: latName
            }
        }, params, {
            click: (ev: any) => {
                me.pointsClick(ev, ev.feature)
            }
        })
    }
}
