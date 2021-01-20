import { Component, Vue } from 'vue-property-decorator';
import { mixinDialogParent } from "@/mixin/dialog/Parent";
import util from '@/utils/index'
/**
 * 这是一个编辑弹窗父容器mixin类
 * 集成mixinDialogParent
 *
 */
@Component({
    mixins: [mixinDialogParent]
})
export class mixinDialogFormParent extends Vue {

    /**
     * 点击新增按钮时
     * 此时isEdit为false
     *
     * @memberof mixinDialogFormParent
     */
    onAddClick() {
        this.showWin(false);
    }

    /**
     * 显示详情弹窗
     * 此时isInfo为true
     *
     * @param {*} [data] 传递给弹窗表单的数据
     * @param {string} [dialogName='dialogForm'] 弹窗ref名称
     * @param {string} [key='infoData'] 数据字段名称
     * @memberof mixinDialogFormParent
     */
    showInfo(data?: any, dialogName: string = 'dialogForm', key: string = 'infoData') {
        const me = this as any;
        // 标识弹窗当前isInfo状态
        me.setDialogValue('isInfo', true, dialogName);
        me.showWin(true, data, dialogName, key);
    }

    /**
     * 显示弹窗
     * 如果有editBefore方法会调用
     *
     * @param {boolean} isEdit 是否修改状态，用于弹窗中做一系列逻辑判断
     * @param {*} [data] 传递给弹窗表单的数据
     * @param {string} [dialogName='dialogForm'] 弹窗ref名称
     * @param {string} [key='infoData'] 数据字段名称
     * @memberof mixinDialogFormParent
     */
    showWin(isEdit: boolean, data?: any, dialogName: string = 'dialogForm', key: string = 'infoData') {
        const me = this as any;
        // 标识当前弹窗编辑状态
        me.setDialogValue('isEdit', isEdit, dialogName);
        me.setDialogHidden(false, dialogName);
        if (!util.isEmpty(data)) {
            me.setDialogValue(key, data, dialogName);
        }
        // 检查是否有editBefore方法，如果有就执行
        me.editBefore && me.editBefore();
    }

    /**
     * 重写并调用mixinDialogParent的onCloseDialog方法
     *
     * @param {string} [dialogName='dialogForm'] 弹窗ref名称
     * @param {string} [key='infoData'] 数据字段名称
     * @memberof mixinDialogFormParent
     */
    onCloseDialog(dialogName: string = 'dialogForm', key: string = 'infoData') {
        // console.log('onCloseDialog');
        const me = this as any;
        me.superOnCloseDialog(dialogName, key);
        // 重置isInfo状态
        me.setDialogValue('isInfo', false, dialogName);
    }
}
