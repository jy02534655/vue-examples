import { Component, Vue } from 'vue-property-decorator';
import { circular as circularPolygon } from 'ol/geom/Polygon';
import Feature from 'ol/Feature';
import GeomPoint from "ol/geom/Point";
import GeomLine from 'ol/geom/LineString';
import { get, assign, filter } from "lodash";
import { Base64 } from "js-base64";
import { rhumbDestination, point as turfPoint } from '@turf/turf'
@Component({
})
export class mixinFeature extends Vue {
    /**
     *
     * 根据一个坐标点并计算给定以公里为单位的距离目的地点的坐标点
     * @param {*} coordinate 坐标
     * @param {number} distance 距离(公里)
     * @param {number} bearing 角度 -180度 到 180度(正北方为0度)
     * @return {*}
     * @memberof mixinFeature
     */
    rhumbDestination(coordinate: any, distance: number, bearing: number): any {
        const point = turfPoint(coordinate),
            newPoint: any =
                rhumbDestination(point, distance, bearing, { units: 'kilometers' })
        return newPoint.geometry.coordinates;
    }
    /**
     * 根据数据创建一个点
     * @param data 数据
     * @param {lonName} 经度字段名称
     * @param {latName} 纬度字段名称
     * @param {isBase64Points} 坐标点是否Base64数据
     */
    createPointByData(data: any, { lonName, latName, isBase64Points }: any) {
        let lon = get(data, lonName),
            lat = get(data, latName);
        if (isBase64Points) {
            lon = (Base64.decode(lon) as any) * 1 - 1;
            lat = (Base64.decode(lat) as any) * 1 + 1;
        }
        return this.createPoint([lon, lat], { data });
    }

    /**
     * 创建一个点
     * @param coordinate 坐标
     * @param data 自定义配置
     * @param {*} style 样式配置
     */
    createPoint(coordinate: any, data?: any, style?: any) {
        const me = this as any;
        return me.createFeature(
            {
                geometry: new GeomPoint(me.transform(coordinate))
            },
            { data, style }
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
    createLineFeature(coordinates: any, data?: any, style?: any): any {
        const me = this as any, list: any = [];
        // 转换坐标系
        coordinates.forEach(function (item: any) {
            list.push(me.transform(item));
        })
        return me.createFeature(new GeomLine(list), { data, style });
    }

    /**
     * 创建一个圆对象
     *
     * @param {*} [coordinate 中心坐标, radius 圆距离中心位置, n 用多少个点绘制圆, sphereRadius 圆的可选半径]
     * @param {*} data 自定义配置
     * @param {*} style 样式配置
     * @return {*}
     * @memberof mixinFeature
     */
    createCircleFeature([coordinate, radius, n, sphereRadius]: any, data?: any, style?: any): any {
        const me = this as any;
        // 转换坐标系
        coordinate = me.transform(coordinate)
        return me.createFeature(circularPolygon(coordinate, radius, n, sphereRadius), { data, style });
    }

    /**
     * 创建一个几何对象
     *
     * @param {*} options 几何对象
     * @param {*} [{ data 自定义配置, style 样式配置 }={}]
     * @return {*}
     * @memberof mixinFeature
     */
    createFeature(options: any, { data, style }: any = {}): any {
        const me = this as any, feature: any = new Feature(options);
        // 设置样式
        style && feature.setStyle(me.getStyle(style));
        // 设置自定义配置
        assign(feature, data);
        return feature;
    }
    /**
     * 图层添加点位
     *
     * @param {string} name 图层名称
     * @param {*} item 点位
     * @memberof mixinFeature
     */
    addFeature(name: string, item: any) {
        const me = this as any, source = me.getLayer(name).getSource();
        source.addFeature(item);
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
