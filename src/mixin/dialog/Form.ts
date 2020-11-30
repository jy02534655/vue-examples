import { Component, Vue } from 'vue-property-decorator';
import { mixinViewDialog } from "@/mixin/view/Dialog";
import { mixinViewForm } from "@/mixin/view/Form";
/**
 * 这是一个弹窗表单mixin类
 * 集成mixinViewDialog,mixinViewForm
 */
@Component({
    mixins: [mixinViewDialog, mixinViewForm]
})
export class mixinDialogForm extends Vue {
    // 是否修改模式
    // 提交表单会根据此配置调用不同的方法去提交数据
    // true 修改，调用this.itemEdit
    // false 新增，调用this.itemAdd
    isEdit: boolean = false;
    // 是否详情模式
    isInfo: boolean = false;

    /**
     * 重写并调用mixinViewForm的submitFormSuccess方法
     *
     * @param {*} { resData, formData }
     * @memberof mixinDialogForm
     */
    submitFormSuccess({ resData, formData }: any) {
        const me = this as any;
        // 新增了dialogName参数，用于mixinDialogParent中关闭弹窗
        // todo { resData: data, formData: formData } 为预留数据，还未使用
        me.superSubmitFormSuccess({ resData, formData, dialogName: me.$vnode.data.ref });
    }

    /**
     * 重写并调用mixinViewDialog的onDialogClose方法
     *
     * @param {string} [refName='form'] 表单ref
     * @memberof mixinDialogForm
     */
    onDialogClose(refName: any = 'form') {
        const me = this as any;
        // 重置表单数据
        me.resetForm(refName);
        me.superOnDialogClose();
    }
}
