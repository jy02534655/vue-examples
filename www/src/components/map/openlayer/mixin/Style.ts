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
import { isEmpty, clearObject } from "@/components/util";

@Component({
})
export class mixinStyle extends Vue {

    /**
     * 根据配置获取style对象
     *
     * @param {*} style 配置或者方法
     * https://openlayers.org/en/latest/apidoc/module-ol_style_Style-Style.html
     * @return {*} style对象
     * @memberof mixinStyle
     */
    getStyle(style: any): any {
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
     * 简化了style以下配置，无须创建对象直接配置即可
     * @param {*} [{
     *         fill, 填充配置
     *         https://openlayers.org/en/latest/apidoc/module-ol_style_Fill-Fill.html
     *         image, 图片配置 通过自定义type配置即可创建对应的图形对象，具体说明见getImg方法
     *         https://openlayers.org/en/latest/apidoc/module-ol_style_Image-ImageStyle.html
     *         stroke, 边框配置
     *         https://openlayers.org/en/latest/apidoc/module-ol_style_Stroke-Stroke.html
     *         text, 文字配置
     *         https://openlayers.org/en/latest/apidoc/module-ol_style_Text-Text.html
     *         backgroundFill, 填充背景配置 同fill
     *         backgroundStroke, 边框背景配置 同stroke
     *         ...param 其他配置
     *     }={}]
     * @return {*} 具体配置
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
            data = clearObject({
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

    /**
     * 获取描边对象
     *
     * @param {*} param 具体配置
     * https://openlayers.org/en/latest/apidoc/module-ol_style_Stroke-Stroke.html
     * @return {*} 描边对象
     * @memberof mixinStyle
     */
    getStroke(param: any): any {
        if (isPlainObject(param)) {
            return new Stroke(param);
        }
        return param;
    }

    /**
     * 获取填充对象
     *
     * @param {*} param 具体配置
     * https://openlayers.org/en/latest/apidoc/module-ol_style_Fill-Fill.html
     * @return {*} 填充对象
     * @memberof mixinStyle
     */
    getFill(param: any): any {
        if (isPlainObject(param)) {
            return new Fill(param);
        }
        return param;
    }

    /**
     * 获取文字对象
     *
     * @param {*} param 具体配置
     * https://openlayers.org/en/latest/apidoc/module-ol_style_Text-Text.html
     * @return {*} 文字对象
     * @memberof mixinStyle
     */
    getText(param: any): any {
        if (isPlainObject(param)) {
            return new Text(this.createStyle(param));
        }
        return param;
    }

    /**
     * 获取图片对象
     *
     * @param {*} [{
     * type 图片类型
     *   默认获取圆形
     *   regularShape 获取正方形
     *   icon 获取图标,
     *   对应图形对象其他参数
     *   ...param }={}]
     * @return {*} 图片对象
     * @memberof mixinStyle
     */
    getImg({ type, ...param }: any = {}): any {
        const me = this as any;
        if (isEmpty(param)) {
            return null;
        }
        let img: any;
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

    /**
     * 获取圆形对象
     *
     * @param {*} param 具体配置
     * https://openlayers.org/en/latest/apidoc/module-ol_style_Circle-CircleStyle.html
     * @return {*} 圆形对象
     * @memberof mixinStyle
     */
    getCircle(param: any): any {
        return new Circle(this.createStyle(param));
    }

    /**
     * 获取正方形对象
     *
     * @param {*} param 具体配置
     * https://openlayers.org/en/latest/apidoc/module-ol_style_RegularShape-RegularShape.html
     * @return {*} 正方形对象
     * @memberof mixinStyle
     */
    getRegularShape(param: any): any {
        return new RegularShape(this.createStyle(param));
    }

    /**
     * 获取图标对象
     *
     * @param {*} param 具体配置
     * https://openlayers.org/en/latest/apidoc/module-ol_style_Icon-Icon.html
     * @return {*} 图标对象
     * @memberof mixinStyle
     */
    getIcon(param: any): any {
        return new Icon(this.createStyle(param));
    }
}
