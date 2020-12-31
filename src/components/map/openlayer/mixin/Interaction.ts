import { Component, Vue } from 'vue-property-decorator';
import { DoubleClickZoom, DragRotate, MouseWheelZoom, DragPan, PinchRotate, PinchZoom } from 'ol/interaction';
import { find } from "lodash"
@Component({
})
export class mixinInteraction extends Vue {

    /**
     * 获取所有交互扩展
     *
     * @return {*} 交互扩展集合
     * @memberof mixinLayer
     */
    getAllInteractions(): any {
        const me = this as any;
        // 获取所有交互扩展
        return me.getMap().getInteractions().getArray();
    }

    /**
    * 根据特征获取交互扩展
    *
    * @param {*} predicate 特征 (Array|Function|Object|string)
    * @return {*} 交互扩展
    * @memberof mixinLayer
    */
    getInteraction(predicate: any): any {
        const me = this as any,
            list = me.getAllInteractions();
        return find(list, predicate);
    }

    /**
     * 根据交互扩展名称,激活/禁用交互扩展
     *
     * @param {string} name
     * @param {boolean} [isActive=false]
     * @memberof mixinInteraction
     */
    changeInteractionActive(name: string, isActive: boolean = false) {
        let type: any
        switch (name) {
            // 双击缩放
            case 'doubleClickZoom':
                type = DoubleClickZoom;
                break;
            //  旋转
            case 'altShiftDragRotate':
                type = DragRotate;
                break;
            // 鼠标滚轮变焦
            case 'mouseWheelZoom':
                type = MouseWheelZoom;
                break;
            // 拖盘 ?
            case 'dragPan':
                type = DragPan;
                break;
            // 夹紧转动 ?
            case 'pinchRotate':
                type = PinchRotate;
                break;
            // 手指缩放
            case 'pinchZoom':
                type = PinchZoom;
                break;
            default:
                break;
        }
        const interaction = this.getInteraction((item: any) => {
            return item instanceof type;
        })
        interaction && interaction.setActive(isActive)
    }
}
