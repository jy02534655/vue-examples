import { Component, Vue, Prop, Emit, Watch } from 'vue-property-decorator';
import { isEmpty, get, defaults } from "lodash";
@Component({
})
export class mixinRoute extends Vue {
    // 点击路径标点方法
    @Emit("routeClick") routeClick() { }

    // 大数量点
    @Prop({
        default: function () {
            return [];
        }
    })
    routeData!: any;
    get bigRouteData() {
        const me = this as any;
        return {
            isLoaded: me.isLoaded,
            data: me.routeData
        };
    }
    // 监听数据
    @Watch("bigRouteData", { immediate: true })
    /**
     * @description
     * @param {any} v: any
     */
    updatedRouteData({ data, isLoaded }: any) {
        // const me = this as any;
        // if (isLoaded && !isEmpty(data)) {
        //     me.addRoutes(data);
        // }
    }

    /**
     * 把地图点数据集合，添加到图层地图显示。
     * @param layerName 图层名称
     * @param iconArr   地图点数据集合
     */
    addRoutes(data: any) {
        const me = this as any,
            {
                // 坐标点是否Base64数据
                isBase64Points,
                // 起点经度字段名称
                startlonName,
                // 起点纬度字段名称
                startlatName,
                // 终点经度字段名称
                endlonName,
                // 终点纬度字段名称
                endlatName,
                // 图层配置
                ...params } = me.finalRoutes,
            // 线图层数据
            lineList: any = [],
            // 点图层数据
            list: any = [];
        // 遍历数据源
        data.forEach((item: any) => {
            // 起点
            const startPoint = me.getRoutesPoints(list, item, {
                lonName: startlonName,
                latName: startlatName,
                isStart: true,
                isBase64Points
            }),
                // 终点
                endPoint = me.getRoutesPoints(list, item, {
                    lonName: endlonName,
                    latName: endlatName,
                    isBase64Points
                });
            // 如果起点和终点存在则添加线数据
            if (startPoint && endPoint) {
                item.startLongitude = startPoint.longitude;
                item.startLatitude = startPoint.latitude;
                item.endLongitude = endPoint.longitude;
                item.endLatitude = endPoint.latitude;
                lineList.push(item)
            }
        });
        // 添加点图层
        me.addRoutesLayer(list, params);
        // 添加线图层
        me.addRoutesLineLayer(lineList);
    }

    /**
     * 根据配置获取点位信息并添加到集合中
     *
     * @param {*} list 集合
     * @param {*} data 数据
     * @param {*} { lonName 经度字段名称, latName 纬度字段名称, isStart = false 是否起点, isBase64Points 坐标点是否Base64数据}
     * @return {*}
     * @memberof mixinRoute
     */
    getRoutesPoints(list: any, data: any, { lonName, latName, isStart = false, isBase64Points }: any): any {
        const me = this as any, lon = get(data, lonName),
            lat = get(data, latName);
        if (lon && lat) {
            // 获取点数据
            const point = {
                isStart: isStart,
                longitude: lon,
                latitude: lat,
                ...data
            };
            if (isBase64Points) {
                me.transformBase64Points(point)
            }
            list.push(point);
            return point;
        }
        return null;
    }

    // #region  线路点位图层
    // 图层配置
    @Prop()
    readonly routes!: Object;
    // 默认配置
    defaultsRoutes: Object = {
        // 坐标点是否Base64数据
        isBase64Points: true,
        // 起点经度字段名称
        startlonName: 'startLongitude',
        // 起点纬度字段名称
        startlatName: 'startLatitude',
        // 终点经度字段名称
        endlonName: 'endLongitude',
        // 终点纬度字段名称
        endlatName: 'endLatitude',
        shape: 'circle',
        size: 5
    };
    // 最终配置
    get finalRoutes() {
        return defaults(this.routes, this.defaultsRoutes);
    }
    // 新增线路图层
    addRoutesLayer(data: any, params: any) {
        const me = this as any;
        me.loadLayer({ name: 'routesLayer', zIndex: 5 }, {
            data: data,
            parser: {
                type: 'json',
                x: 'longitude',
                y: 'latitude'
            }
        }, params, {
            click: (ev: any) => {
                me.routeClick(ev, ev.feature)
            }
        })
    }
    // #endregion

    // #region  线路图层
    // 图层配置
    @Prop()
    readonly routesLine!: Object;
    // 默认配置
    defaultsRoutesLine: Object = {
        shape: 'arc',
        size: 1,
        color: '#8C1EB2',
        animate: {
            interval: 0.1,
            trailLength: 0.4,
            duration: 2
        },
        style: {
            opacity: 0.8
        }
    };
    // 最终配置
    get finalRoutesLine() {
        return defaults(this.routesLine, this.defaultsRoutesLine);
    }
    // 新增线路图层
    addRoutesLineLayer(data: any) {
        const me = this as any;
        me.loadLayer({ name: 'routesLineLayer', type: 'line', zIndex: 6, blend: 'normal' }, {
            data,
            parser: {
                type: 'json',
                x: 'startLongitude',
                y: 'startLatitude',
                x1: 'endLongitude',
                y1: 'endLatitude'
            }
        }, me.finalRoutesLine)
    }
    // #endregion
}
