import { Component, Vue } from 'vue-property-decorator';
import { circular as circularPolygon } from 'ol/geom/Polygon';
import Feature from 'ol/Feature';
import GeomPoint from "ol/geom/Point";
import GeomLine from 'ol/geom/LineString';
import GeomPolygon from 'ol/geom/Polygon';
import { get, assign, filter, toFinite, reverse } from "lodash";
import { Base64 } from "js-base64";
import { rhumbDestination, point as turfPoint, lineArc } from '@turf/turf'
@Component({
})
export class mixinFeature extends Vue {
    /**
     * 转换角度，如果角度大于180则转换为正北方为0度的负角度
     *
     * @param {number} v
     * @return {*}
     * @memberof mixinFeature
     */
    transformBearing(v: number): any {
        v = toFinite(v);
        return v > 180 ? v - 360 : v;
    }

    /**
     *
     * 根据一个坐标点并计算给定以公里为单位的距离目的地点的坐标点
     * 角度超过180会自动转换
     * @param {*} coordinate 坐标
     * @param {number} distance 距离(公里)
     * @param {number} bearing 角度 -180度 到 180度(正北方为0度)
     * @return {*}
     * @memberof mixinFeature
     */
    rhumbDestination(coordinate: any, distance: number, bearing: number): any {
        const point = turfPoint(coordinate),
            newPoint: any =
                rhumbDestination(point, distance, this.transformBearing(bearing))
        return newPoint.geometry.coordinates;
    }

    /**
     * 接收一个中心和半径，两个角度，计算出由 bearing1 为起点、bearing2 为终点的指定的圆弧并返回坐标集
     * 角度超过180会自动转换
     * @param {*} coordinate 坐标
     * @param {number} radius 圆的半径
     * @param {number} bearing1 开始角度 -180度 到 180度(正北方为0度)
     * @param {number} bearing2 结束角度 -180度 到 180度(正北方为0度)
     * @return {*}
     * @memberof mixinFeature
     */
    lineArc(coordinate: any, radius: number, bearing1: number, bearing2: number): any {
        const point = turfPoint(coordinate),
            newPoint: any =
                lineArc(point, radius, this.transformBearing(bearing1), this.transformBearing(bearing2));
        return newPoint.geometry.coordinates;
    }

    /**
     * 创建一个扇形
     * 角度超过180会自动转换
     * @param {*} coordinate 坐标
     * @param {number} radius1 起始半径(公里)
     * @param {number} radius2 结束半径(公里)
     * @param {number} bearing1 开始角度 -180度 到 180度(正北方为0度)
     * @param {number} bearing2 结束角度 -180度 到 180度(正北方为0度)
     * @return {*}
     * @memberof mixinFeature
     */
    fanShaped(coordinate: any, radius1: number, radius2: number, bearing1: number, bearing2: number): any {
        const me = this as any,
            // 获取到起始半径圆弧的点坐标
            sPoints = me.lineArc(coordinate, radius1, bearing1, bearing2),
            // 获取到结束半径圆弧的点坐标
            ePoints = me.lineArc(coordinate, radius2, bearing1, bearing2);
        // 反转结束圆弧
        reverse(ePoints)
        // 连接两段圆弧
        ePoints.forEach((item: any) => {
            sPoints.push(item);
        })
        // 连接起点
        sPoints.push(sPoints[0]);
        // 转换坐标系
        sPoints.forEach(function (item: any) {
            me.transform(item);
        })
        return new GeomPolygon([sPoints]);
    }

    /**
     * 创建一个扇形 对象
     *
     * @param {*} { coordinate, radius1, radius2, bearing1, bearing2 }
     * @param {*} [data] 自定义配置
     * @param {*} [style] 样式配置
     * @return {*}  {*}
     * @memberof mixinFeature
     */
    createFanShapedFeature({ coordinate, radius1, radius2, bearing1, bearing2 }: any, data?: any, style?: any): any {
        return this.createFeature(this.fanShaped(coordinate, radius1, radius2, bearing1, bearing2), { data, style });
    }

    /**
     * 根据数据创建一个点
     * @param data 数据
     * @param {lonName} 经度字段名称
     * @param {latName} 纬度字段名称
     * @param {isBase64Points} 坐标点是否Base64数据
     */
    createPointByData(data: any, { lonName, latName, isBase64Points, style }: any) {
        let lon = get(data, lonName),
            lat = get(data, latName);
        if (isBase64Points) {
            lon = (Base64.decode(lon) as any) * 1 - 1;
            lat = (Base64.decode(lat) as any) * 1 + 1;
        }
        return this.createPoint([lon, lat], { data, style });
    }

    /**
     * 创建一个点
     * @param coordinate 坐标
     * @param data 自定义配置
     * @param {*} style 样式配置
     */
    createPoint(coordinate: any, params: any) {
        const me = this as any;
        return me.createFeature(
            {
                geometry: new GeomPoint(me.transform(coordinate))
            },
            params
        );
    }
    /**
     * 创建一个线对象
     *
     * @param {*} [coordinate 中心坐标, radius 圆距离中心位置, n 用多少个点绘制圆, sphereRadius 圆的可选半径]
     * @param {*} data 自定义配置
     * @param {*} style 样式配置
     * @return {*}
     * @memberof mixinFeature
     */
    createLineFeature(coordinates: any, params: any): any {
        const me = this as any, list: any = [];
        // 转换坐标系
        coordinates.forEach(function (item: any) {
            list.push(me.transform(item));
        })
        return me.createFeature(new GeomLine(list), params);
    }

    /**
     * 创建一个圆->设置样式->设置额外数据
     *
     * @param {*} [coordinate 中心坐标, radius 圆距离中心位置, n 用多少个点绘制圆, sphereRadius 圆的可选半径]
     * @param {*} params [{ style 样式, ...data 额外数据}={}]
     * @return {*}  {*}
     * @memberof mixinFeature
     */
    createCircleFeature([coordinate, radius, n, sphereRadius]: any, params: any): any {
        const me = this as any;
        return me.createFeature(circularPolygon(coordinate, radius, n, sphereRadius), params);
    }

    /**
     * 创建几何对象->设置样式->设置额外数据
     * 返回几何对象
     *
     * @param {*} options 配置
     * @param {*} [{ style 样式, ...data 额外数据}={}]
     * @return {*}  {*}
     * @memberof mixinFeature
     */
    createFeature(options: any, { style, ...data }: any = {}): any {
        const me = this as any,
            // 创建几何对象
            feature: any = new Feature(options);
        // 设置样式
        style && feature.setStyle(me.getStyle(style));
        // 设置额外数据
        assign(feature, data);
        // 返回几何对象
        return feature;
    }

    /**
     * 图层添加几何对象
     *
     * @param {string} name 图层名称
     * @param {*} feature 几何对象
     * @memberof mixinFeature
     */
    addFeature(name: string, feature: any) {
        const me = this as any,
            // 根据图层获取数据源
            source = me.getLayer(name).getSource();
        // 数据源添加几何对象
        source.addFeature(feature);
    }
    /**
     * 根据特征获取点位集合
     *
     * @param {string} name 图层名称
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @memberof mixinFeature
     */
    getFeatures(name: string, predicate: any) {
        const me = this as any, list = me.getLayer(name).getSource().getFeatures();
        return filter(list, predicate);
    }
}
