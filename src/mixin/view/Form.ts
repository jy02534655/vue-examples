import { Component, Vue, Emit } from 'vue-property-decorator';
import { isString, set, get, cloneDeep } from "lodash";
import { superFun } from '@/utils/Annotate'
/**
 * 这是一个表单mixin类
 * 提供了一些表单提交数据的通用方法
 */
@Component({
})
export class mixinViewForm extends Vue {

    /**
     * 定义submitSuccess事件
     * 一般在提交数据成功后出发
     *
     * @memberof mixinViewForm
     */
    @Emit('submitSuccess') submitSuccess() {
    }

    // 表单数据
    // 表单组件需要如下设置 :model="formData"
    formData: any = {
    };

    /**
     *
     * 触发submitSuccess事件
     * 事件触发前如果需要处理一些交互逻辑
     * 可以定义一个successAfter方法
     *
     * @param {*} data 事件传递参数
     * @memberof mixinViewForm
     */
    @superFun()
    submitFormSuccess(data: any) {
        const me = this as any;
        // 检查是否有successAfter方法，如果有就执行
        me.successAfter && me.successAfter(data);
        me.submitSuccess(data);
    }

    /**
     * 提交formData中的数据
     * 提交表单会根据isEdit配置调用不同的方法去提交数据
     * 需要定义好 itemAdd 和 itemEdit 方法
     *
     * @param {string} mes 提示消息，如果有值会弹出确认弹窗
     * @memberof mixinViewForm
     */
    onSubmit(mes: string) {
        const me = this as any,
            // 提交表单会根据isEdit配置调用不同的方法去提交数据
            submitFun = me.isEdit ? me.itemEdit : me.itemAdd, formData = me.formData;
        me.submitForm(submitFun, formData, {
            mes
        }).then(({ data }: any = {}) => {
            // todo { resData: data, formData: formData } 为预留数据，还未使用
            me.submitFormSuccess({ resData: data, formData: formData });
        });
    }

    /**
     * 校验表单并提交数据，支持Promise.resolve
     *
     * @param {Function} submitFun 提交方法
     * @param {*} params 提交参数
     * @param {*} [{
     *         ref = 'form', form表单ref
     *         mes = '' 提示消息，如果有值会弹出确认弹窗
     *     }={}]
     * @return {*}  {*}
     * @memberof mixinViewForm
     */
    submitForm(submitFun: Function, params: any, {
        ref = 'form',
        mes = ''
    }: any = {}): any {
        return new Promise((resolve) => {
            const me = this as any, form = me.$refs[ref];
            // 验证表单
            form.validate((valid: any) => {
                if (valid) {
                    // 判断是否需要弹出确认弹窗
                    if (mes && isString(mes)) {
                        me.$confirm(mes, "提示", {
                            confirmButtonClass: "btn-blue"
                        }).then(() => {
                            submitFun(params).then((res: any) => {
                                resolve(res);
                            })
                        });
                    } else {
                        submitFun(params).then((res: any) => {
                            resolve(res);
                        })
                    }
                }
            });
        }).catch(() => { });
    }

    // 验证表单部分数据
    validateForm(validateList: any, formName = "form") {
        return new Promise((resolve, reject) => {
            const me = this as any,
                form = me.$refs[formName];
            let is = true;
            form.validateField(validateList, function (v: any) {
                v ? (is = false) : "";
            });
            if (is) {
                resolve();
            } else {
                reject();
            }
        });
    }

    // 验证部分表单数据
    submitFormBack(validateList: any, submitFun: any, params: any) {
        return new Promise((resolve, reject) => {
            const me = this as any;
            me.validateForm(validateList)
                .then(() => {
                    submitFun(params)
                        .then((res: any) => {
                            resolve(res);
                        })
                        .catch(() => {
                            reject();
                        });
                })
                .catch(() => {
                    reject();
                });
        });
    }

    submitFormDataBack(validateList: any, submitFun: any) {
        const me = this as any;
        return me.submitFormBack(validateList, submitFun, me.formData)
    }

    /**
     * 重置表单
     *
     * @param {string} [refName="form"] 表单ref
     * @memberof mixinViewForm
     */
    resetForm(refName: string = "form") {
        // 因为按钮点击事件默认第一个参数为按钮本身，所以这里需要处理一下逻辑
        if (!isString(refName)) {
            refName = 'form';
        }
        const me = this as any,
            // 获取表单对象
            ref = me.$refs[refName];
        // 重置表单数据
        ref && ref.resetFields();
    }

    // 备份数据
    tempFormData: any = {};

    /**
     * 设置备份数据
     *
     * @param {*} value 需要备份的数据
     * @param {string} [path="tempFormData"] 备份数据储存字段名称
     * @memberof mixinViewForm
     */
    setTempData(value: any, path: string = "tempFormData") {
        const me = this as any;
        set(me, path, cloneDeep(value));
    }

    /**
     * 重置表单并还原为备份数据到指定字段
     *
     * @param {string} [path="formData"] 备份数据还原后储存字段名称
     * @param {*} [{
     *         getPath = "tempFormData", 备份数据储存字段名称
     *         refName = "form" 表单ref
     *     }={}]
     * @memberof mixinViewForm
     */
    restTempData(path: string = "formData", {
        getPath = "tempFormData",
        refName = "form"
    }: any = {}) {
        // 因为按钮点击事件默认第一个参数为按钮本身，所以这里需要处理一下逻辑
        if (!isString(path)) {
            path = 'formData';
        }
        const me = this as any;
        // 重置表单
        me.resetForm(refName)
        // 重置表单数据
        set(me, path, cloneDeep(get(me, getPath)));
    }
}
