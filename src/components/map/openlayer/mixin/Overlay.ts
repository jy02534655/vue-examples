import { Component, Vue } from 'vue-property-decorator';
import Overlay from "ol/Overlay";
import { filter, assign, find } from "lodash";
@Component({
})
export class mixinOverlay extends Vue {

    /**
     * 创建覆盖物->设置额外数据
     *
     * @param {*} options 覆盖物配置
     * https://openlayers.org/en/latest/apidoc/module-ol_Overlay-Overlay.html
     * @param {*} data 额外数据
     * @return {*} 覆盖物对象
     * @memberof mixinOverlay
     */
    createOverlay(options: any, data: any): any {
        const overlay = new Overlay(options);
        // 设置额外数据
        assign(overlay, data);
        // 返回几何对象
        return overlay;
    }

    /**
     * 添加覆盖物到地图中
     *
     * @param {*} overlay 覆盖物对象
     * @memberof mixinOverlay
     */
    addOverlay(overlay: any) {
        const me = this as any;
        me.getMap().addOverlay(overlay);
    }

    /**
    * 根据名称获取覆盖物
    *
    * @param {*} overlayName 名称
    * @return {*} 覆盖物对象
    * @memberof mixinLayer
    */
    getOverlayByName(overlayName: any): any {
        return this.getOverlay({ overlayName });
    }

    /**
    * 根据特征获取覆盖物
    *
    * @param {*} predicate 特征 (Array|Function|Object|string)
    * @return {*} 覆盖物对象
    * @memberof mixinLayer
    */
    getOverlay(predicate: any): any {
        const me = this as any,
            list = me.getMap().getOverlays().getArray();
        return find(list, predicate);
    }

    /**
     * 根据名称移除覆盖物
     *
     * @param {string} overlayName 名称
     * @memberof mixinOverlay
     */
    removeOverlayByName(overlayName: string) {
        this.removeOverlay({ overlayName });
    }

    /**
     * 根据特征移除覆盖物
     *
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @memberof mixinLayer
     */
    removeOverlay(predicate: any) {
        const me = this as any,
            // 获取地图对象
            map = me.getMap(),
            // 根据特征获取覆盖物集合
            list = me.getOverlays(predicate);
        list.forEach((overlay: any) => {
            // 移除覆盖物
            map.removeOverlay(overlay);
        })
    }

    /**
     * 根据特征获取覆盖物集合
     *
     * @param {*} predicate 特征 (Array|Function|Object|string)
     * @return {*} 覆盖物对象集合
     * @memberof mixinLayer
     */
    getOverlays(predicate: any): any {
        const me = this as any,
            list = me.getMap().getOverlays().getArray();
        return filter(list, predicate);
    }

    // #region  操作覆盖物

    /**
     * 覆盖物html元素移除指定样式
     *
     * @param {string} name 组件名称
     * @param {string} cls 待移除样式
     * @memberof mixinDraw
     */
    removeOverlayElementClass(name: string, cls: string) {
        this.changeOverlayElementClass(name, cls);
    }

    /**
     * 覆盖物html元素新增指定样式
     *
     * @param {string} name 组件名称
     * @param {string} cls 待添加样式
     * @memberof mixinDraw
     */
    addOverlayElementClass(name: string, cls: string) {
        this.changeOverlayElementClass(name, cls, true);
    }

    /**
     * 覆盖物html元素新增/移除指定样式
     *
     * @param {string} name 组件名称
     * @param {string} cls 待处理样式
     * @param {boolean} [isAdd=false] 是否新增
     * @memberof mixinDraw
     */
    changeOverlayElementClass(name: string, cls: string, isAdd: boolean = false): any {
        const me = this as any, overlay = me.getOverlayByName(name);
        if (overlay) {
            // 找到组件已有样式
            const classList = overlay.getElement().classList
            if (isAdd) {
                // 添加样式
                classList.add(cls);
            } else {
                // 移除样式
                classList.remove(cls);
            }
        }
    }

    /**
     * 覆盖物html元素设置样式
     *
     * @param {string} name 组件名称
     * @param {*} className 样式名称
     * @memberof mixinDraw
     */
    setOverlayElementClass(name: string, className: any) {
        this.setOverlayElement(name, { className })
    }

    /**
     * 覆盖物html元素设置html
     *
     * @param {string} name 组件名称
     * @param {*} innerHTML 指定html
     * @memberof mixinDraw
     */
    setOverlayElementHtml(name: string, innerHTML: any) {
        this.setOverlayElement(name, { innerHTML })
    }

    /**
     * 覆盖物html元素设置属性
     *
     * @param {string} name 组件名称
     * @param {*} data 属性配置
     * @memberof mixinDraw
     */
    setOverlayElement(name: string, data: any) {
        const me = this as any,
            overlay = me.getOverlayByName(name);
        if (overlay) {
            assign(overlay.getElement(), data);
        }
    }

    /**
     * 创建覆盖物->设置覆盖物element属性->设置额外数据->将覆盖物添加到地图中
     *
     * @param {*} options 覆盖物配置
     * https://openlayers.org/en/latest/apidoc/module-ol_Overlay-Overlay.html
     * @param {*} data 额外数据
     * @param {*} [elementOptions={}] 覆盖物内置div元素配置
     * @memberof mixinDraw
     */
    addElementOverlay(options: any, data: any, elementOptions: any = {}) {
        const me = this as any,
            // 创建一个容器
            element = document.createElement("div");
        assign(element, elementOptions);
        options.element = element;
        // 创建一个提示对象
        const overlay = me.createOverlay(options, data);
        me.addOverlay(overlay);
    }
    // #endregion
}
