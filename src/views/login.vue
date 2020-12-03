<template>
    <div class="big-bg bg-100 bh bc">
        <div class="form-bg">
            <div class="login-form">
                <el-form
                    :model="formData"
                    :rules="rules"
                    ref="form"
                    class="form"
                >
                    <el-form-item prop="loginname">
                        <el-input
                            class="form-input"
                            autocomplete="new-password"
                            placeholder="请输入账号"
                            v-model="formData.loginname"
                            clearable
                        >
                            <div
                                slot="prefix"
                                class="ico-user bg-contain ico"
                            ></div>
                        </el-input>
                    </el-form-item>
                    <el-form-item prop="password">
                        <zb-pass
                            class="form-input"
                            placeholder="请输入密码"
                            maxlength="16"
                            v-model="formData.password"
                            clearable
                        >
                            <div
                                slot="prefix"
                                class="ico-pass bg-contain ico"
                            ></div>
                        </zb-pass>
                    </el-form-item>
                    <div class="bh bend last-item">
                        <el-checkbox v-model="checked">记住密码</el-checkbox>
                    </div>
                </el-form>
                <div class="bh bc">
                    <el-button
                        ref="loginClick"
                        @click="onLogin"
                        class="btn-blue login-btn"
                    >登录</el-button>
                    <el-button
                        @click="onRetrievePassClick"
                        class="login-btn"
                    >忘记密码</el-button>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { Action } from "vuex-class";
import { userLogin } from "@/api/core/user";
import cookies from "@/utils/store/cookies";
import setting from "@/setting";
// 密码储存位置
const userKey = setting.appName + "user";
@Component({ name: "Login" })
export default class Login extends Vue {
    formData = {
        loginname: "",
        password: ""
    };
    // 是否记住密码
    checked = false;
    rules = {
        loginname: [
            {
                required: true,
                message: "请输入账号"
            }
        ],
        password: [
            {
                required: true,
                message: "请输入密码"
            }
        ]
    };

    @Action("account/loginSuccess") loginSuccess: any;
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
    // 验证部分表单数据并登录
    submitFormBack(validateList: any, submitFun: any) {
        return new Promise((resolve, reject) => {
            const me = this;
            me.validateForm(validateList)
                .then(() => {
                    submitFun(me.formData)
                        .then((res: any) => {
                            me.loginSuccess(res);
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
    // 账号用户登录按钮
    onLogin() {
        const me = this;
        me.loginSuccess({ data: { user: {}}});
    }

    getCookie() {
        const _user = cookies.get(userKey);
        if (_user) {
            const data = JSON.parse(_user);
            this.formData.loginname = data.loginname;
            this.formData.password = data.password;
            this.checked = true;
        }
    }
    // 记住密码选中事件
    handleCheck() {
        this.checked = !this.checked;
        if (!this.checked) {
            cookies.set(userKey, ""); // 删除_user的办法
        }
    }
    // 忘记密码
    onRetrievePassClick() {
        const me = this as any;
        me.$router.push({
            name: "RetrievePass"
        });
    }
    // 页面加载调用获取cookie值
    mounted() {
        this.getCookie();
    }
}
</script>
<style lang="scss" scoped>
@import "~@/assets/sass/login.scss";

/deep/.form {
    .sm-input,
    .form-input {
        .el-input__inner {
            padding-left: 48px;
        }
    }
}
</style>
