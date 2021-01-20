import { Component, Vue } from 'vue-property-decorator';
import { circular as circularPolygon } from 'ol/geom/Polygon';
import Feature from 'ol/Feature';
import { LineString, Point, Polygon } from 'ol/geom';
import { assign, filter, toFinite, reverse } from "lodash";
import { Base64 } from "js-base64";
import { rhumbDestination, point as turfPoint, lineArc, distance } from '@turf/turf';
import { getDataByConfig } from "@/components/util";
@Component({
})
export class mixinFeature extends Vue {
    // #region  帮助模块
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
     * 计算距离
     *
     * @param {*} [p1 开始经度, p2 开始纬度, p3 结束经度, p4 结束纬度]
     * @return {*} 距离(km)
     * @memberof mixinFeature
     */
    distance([p1, p2, p3, p4]: any): any {
        const from = turfPoint([p1, p2]),
            to = turfPoint([p3, p4]),
            count = distance(from, to);
        // console.log('turf计算距离', count);
        return count;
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
     * @return {*} 坐标集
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
     * @return {*} 多边形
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
        return new Polygon([sPoints]);
    }
    // #endregion

    /**
     * 创建扇形->设置样式->设置额外数据
     * 角度超过180会自动转换
     * @param {*} { coordinate 中心点, radius1 开始半径(公里), radius2 结束半径(公里), bearing1 开始角度 , bearing2 结束角度}
     * params [{ style 样式, ...data 额外数据}={}]
     * @return {*}  几何对象
     * @memberof mixinFeature
     */
    createFanShapedFeature({ coordinate, radius1, radius2, bearing1, bearing2 }: any, params: any): any {
        return this.createFeature(this.fanShaped(coordinate, radius1, radius2, bearing1, bearing2), params);
    }

    /**
     * 根据数据创建点->设置样式->设置额外数据
     *
     * @param {*} data 数据
     * @param {*} { lonName 经度字段名称, latName 纬度字段名称, isBase64Points 坐标点是否Base64数据, style }
     * @return {*} 几何对象
     * @memberof mixinFeature
     */
    createPointByData(data: any, { fieldConfig, isBase64Points, style }: any): any {
        let { lon, lat } = getDataByConfig(data, fieldConfig);
        if (isBase64Points) {
            lon = (Base64.decode(lon) as any) * 1 - 1;
            lat = (Base64.decode(lat) as any) * 1 + 1;
        }
        return this.createPoint([lon, lat], { data, style });
    }

    /**
     * 创建点->设置样式->设置额外数据
     *
     * @param {*} coordinate 坐标
     * @param {*} params [{ style 样式, ...data 额外数据}={}]
     * @return {*}   几何对象
     * @memberof mixinFeature
     */
    createPoint(coordinate: any, params: any): any {
        const me = this as any;
        return me.createFeature(
            {
                geometry: new Point(coordinate)
            },
            params
        );
    }

    /**
     * 创建线段->设置样式->设置额外数据
     *
     * @param {*} coordinates 坐标集合
     * @param {*} params [{ style 样式, ...data 额外数据}={}]
     * @return {*}   几何对象
     * @memberof mixinFeature
     */
    createLineFeature(coordinates: any, params: any): any {
        const me = this as any;
        return me.createFeature(new LineString(coordinates), params);
    }

    /**
     * 创建一个圆->设置样式->设置额外数据
     *
     * @param {*} [coordinate 中心坐标, radius 圆距离中心位置, n 用多少个点绘制圆, sphereRadius 圆的可选半径]
     * @param {*} params [{ style 样式, ...data 额外数据}={}]
     * @return {*}   几何对象
     * @memberof mixinFeature
     */
    createCircleFeature([coordinate, radius, n, sphereRadius]: any, params: any): any {
        const me = this as any;
        return me.createFeature(circularPolygon(coordinate, radius, n, sphereRadius), params);
    }

    /**
     * 创建几何对象->设置样式->设置额外数据
     *
     *
     * @param {*} options 配置
     * @param {*} [{ style 样式, ...data 额外数据}={}]
     * @return {*}  几何对象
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
            source = me.getLayerSource(name);
        // 数据源添加几何对象
        source.addFeature(feature);
    }

    /**
     * 根据特征获取几何对象集合
     *
     * @param {string} name 图层名称
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @return {*} 几何对象集合
     * @memberof mixinFeature
     */
    getFeatures(name: string, predicate: any): any {
        const me = this as any, list = me.getLayerSource(name).getFeatures();
        return filter(list, predicate);
    }

    /**
     * 根据特征移除几何对象
     *
     * @param {string} name 图层名称
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @memberof mixinLayer
     */
    removeFeature(name: string, predicate: any) {
        const me = this as any,
            // 获取地图对象
            source = me.getLayerSource(name),
            // 根据特征获取覆盖物集合
            list = me.getFeatures(predicate);
        list.forEach((overlay: any) => {
            // 移除覆盖物
            source.removeFeature(overlay);
        })
    }
}
