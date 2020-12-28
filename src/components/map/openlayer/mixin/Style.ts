import { Component, Vue } from 'vue-property-decorator';
// 样式
import {
    Fill,
    Stroke,
    Circle,
    Style,
    Text,
    RegularShape,
    Icon
} from "ol/style";

import {
    isPlainObject, isFunction
} from "lodash";

@Component({
})
export class mixinStyle extends Vue {
    /**
     * 根据配置获取style对象
     *
     * @param {*} style 配置或者方法
     * @return {*}
     * @memberof mixinStyle
     */
    getStyle(style: any): any {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_Style-Style.html
        const me = this as any;
        // 如果style是一个方法
        if (isFunction(style)) {
            // 这个方法返回的是一个配置
            return (data: any) => {
                // 重新处理以便通过配置返回样式
                return me.getStyle(style(data));
            };
        }
        return new Style(this.createStyle(style));
    }

    /**
     * 根据参数生成配置
     * 适用与需要生成各种样式配置的场景
     *
     * @param {*} [{
     *         fill, 填充配置
     *         image, 图片配置
     *         stroke, 边框配置
     *         text, 文字配置
     *         backgroundFill, 填充背景配置
     *         backgroundStroke, 边框背景配置
     *         ...param 其他配置
     *     }={}]
     * @return {*}
     * @memberof mixinStyle
     */
    createStyle({
        fill,
        image,
        stroke,
        text,
        backgroundFill,
        backgroundStroke,
        ...param
    }: any = {}): any {
        const me = this as any,
            // 返回配置并清除空值
            data = me.clearObject({
                fill: me.getFill(fill),
                image: me.getImg(image),
                stroke: me.getStroke(stroke),
                text: me.getText(text),
                backgroundFill: me.getFill(backgroundFill),
                backgroundStroke: me.getStroke(backgroundStroke),
                ...param
            });
        // console.log(data);
        return data;
    }

    // 获取边框对象
    getStroke(param: any) {
        if (isPlainObject(param)) {
            return new Stroke(param);
        }
        return param;
    }
    // 获取填充对象
    getFill(param: any) {
        if (isPlainObject(param)) {
            return new Fill(param);
        }
        return param;
    }
    // 获取文字对象
    getText(param: any) {
        if (isPlainObject(param)) {
            return new Text(this.createStyle(param));
        }
        return param;
    }

    // 获取图片对象
    getImg({ type, ...param }: any = {}) {
        const me = this as any;
        if (me.isEmpty(param)) {
            return null;
        }
        let img;
        switch (type) {
            case "regularShape":
                // 获取正方形
                img = me.getRegularShape(param);
                break;
            case "icon":
                // 获取图标
                img = me.getIcon(param);
                break;
            default:
                // 默认获取圆形
                img = me.getCircle(param);
                break;
        }
        return img;
    }
    // 获取圆形
    getCircle(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_Circle-CircleStyle.html
        return new Circle(this.createStyle(param));
    }
    // 获取正方形
    getRegularShape(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_RegularShape-RegularShape.html
        return new RegularShape(this.createStyle(param));
    }
    // 获取图标
    getIcon(param: any) {
        // https://openlayers.org/en/latest/apidoc/module-ol_style_Icon-Icon.html
        return new Icon(this.createStyle(param));
    }
}
