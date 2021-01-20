import { Component, Vue, Watch } from 'vue-property-decorator';
import { getCode } from "@/api/core/user";
import { debounce } from "@/utils/Annotate";
// 发送验证码频率限制
const TIME_COUNT = 60;
/**
 * 发送验证码
 */
@Component({
})
export class mixinCoreCode extends Vue {
    // 验证码按钮禁用状态
    codeDisable = true;
    // 是否显示倒计时按钮
    isShowCount = true;
    count = "";
    timer = null;

    @Watch("formData.phone")
    updatePhone() {
        this.onPhoneChange();
    }
    // 手机号码变化时
    @debounce(500)
    onPhoneChange() {
        const me = this as any;
        // 验证手机号码是否正确
        me.validateForm(["phone"])
            .then(() => {
                // 倒计时按钮默认禁用
                let codeDisable = true;
                // 如果手机号码正确并且可以显示倒计时按钮
                if (me.isShowCount) {
                    codeDisable = false;
                }
                // 存储倒计时按钮禁用状态
                me.codeDisable = codeDisable;
            })
            .catch(() => {
                me.codeDisable = true;
            });
    }
    // 获取验证码
    getCode() {
        const me = this as any;
        me.validateForm(["phone"])
            .then(() => {
                // 如果定时器不存在
                if (!me.timer) {
                    // 倒计时显示
                    me.count = TIME_COUNT;
                    // 隐藏发送文字
                    me.isShowCount = false;
                    // 禁用按钮
                    me.codeDisable = true;
                    // 创建定时器
                    me.timer = setInterval(() => {
                        if (me.count > 0 && me.count <= TIME_COUNT) {
                            // 倒计时
                            me.count--;
                        } else {
                            me.endTimer();
                        }
                    }, 1000);

                    getCode(me.formData.username).catch(() => {
                        me.endTimer();
                    });
                }
            })
            .catch(() => { });
    }
    // 结束定时器
    endTimer() {
        // 倒计时结束
        // 显示发送文字
        const me = this as any;
        me.isShowCount = true;
        // 清除定时器
        clearInterval(me.timer);
        me.timer = null;
        // 校验是否启用按钮
        me.onUserNameChange();
    }
}
