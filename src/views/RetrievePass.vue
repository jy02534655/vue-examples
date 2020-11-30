<template>
    <div class="big-bg bg-100 bh bc">
        <div class="form-bg">
            <div class="login-form">
                <el-form :model="formData" :rules="rules" ref="form" class="form">
                    <!-- 找回密码部分 -->
                    <el-form-item prop="username" v-if="!isNext">
                        <el-input class="form-input" autocomplete="new-password" placeholder="请输入用户名" v-model="formData.username" clearable>
                        </el-input>
                    </el-form-item>
                    <el-form-item prop="userNo" v-if="!isNext">
                        <el-input class="form-input" autocomplete="new-password" placeholder="请输入身份证号码" v-model="formData.userNo" clearable>
                        </el-input>
                    </el-form-item>
                    <el-form-item prop="phone" v-if="!isNext">
                        <el-input class="form-input" autocomplete="new-password" placeholder="请输入手机号" v-model="formData.phone" clearable>
                        </el-input>
                    </el-form-item>
                    <el-form-item prop="receiveCode" v-if="!isNext">
                        <div class="bh bstart">
                            <el-input class="sm-input" clearable placeholder="请输入验证码" v-model="formData.receiveCode">
                            </el-input>
                            <el-button class="btn-blue code-btn tc" :disabled="codeDisable" @click="getCode">
                                <span v-show="isShowCount">获取验证码</span>
                                <span v-show="!isShowCount">{{ count }} s</span>
                            </el-button>
                        </div>
                    </el-form-item>
                    <!-- 设值新密码 -->
                    <el-form-item prop="newPassword" v-if="isNext">
                        <zb-pass v-model="formData.newPassword" maxlength="16" placeholder="请输入新密码" clearable></zb-pass>
                    </el-form-item>
                    <el-form-item prop="newPasswordTow" v-if="isNext">
                        <zb-pass v-model="formData.newPasswordTow" maxlength="16" placeholder="请输入重复新密码" clearable></zb-pass>
                    </el-form-item>
                </el-form>
                <div class="bh bc">
                    <el-button ref="loginClick" @click="onBackClick" class="login-btn" v-if="!isNext">返回登陆</el-button>
                    <el-button ref="loginClick" @click="onNextClick" class="login-btn btn-blue" v-if="!isNext">下一步</el-button>
                    <el-button ref="loginClick" @click="onPreviousClick" class="login-btn" v-if="isNext">上一步</el-button>
                    <el-button ref="loginClick" @click="onRetrievePassClick" class="login-btn btn-blue" v-if="isNext">提交</el-button>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { Action } from "vuex-class";
import { retrievePass, setPass } from "@/api/core/user";
import valid from "@/utils/valid";
import { mixinCoreCode } from "@/mixin/core/Code";
import { mixinViewForm } from "@/mixin/view/Form";
@Component({
    name: "RetrievePass",
    mixins: [mixinCoreCode, mixinViewForm]
})
export default class RetrievePass extends Vue {
    @Action("account/loginSuccess") loginSuccess: any;

    // 是否下一步
    isNext: boolean = false;
    formData = {
        username: "",
        userNo: "",
        phone: "",
        receiveCode: "",
        newPassword: "",
        newPasswordTow: ""
    };
    rules = {
        username: [
            {
                required: true,
                message: "请输入用户名"
            }
        ],
        userNo: [
            {
                required: true,
                message: "请输入身份证号码"
            }
        ],
        phone: [
            {
                required: true,
                message: "请输入手机号"
            },
            {
                validator: valid.mobile
            }
        ],
        receiveCode: [
            {
                required: true,
                message: "请输入验证码"
            }
        ],
        newPassword: [
            { required: true, message: "请输入新密码" },
            { validator: valid.pass }
        ],
        newPasswordTow: [
            { required: true, message: "请输入重复新密码" },
            {
                validator: this.passwordTow
            }
        ]
    };

    // 判断密码是否相同
    passwordTow(rule: any, value: any, callback: Function) {
        let meaasge = "";
        if (this.formData.newPassword != value) {
            meaasge = "新密码和重复密码不一致!";
        }
        meaasge ? callback(meaasge) : callback();
    }

    // 点击返回
    onBackClick() {
        const me = this as any;
        me.$router.back(-1);
    }
    // 点击下一步找回密码
    onNextClick() {
        const me = this as any;
        me.submitFormDataBack(
            ["username", "userNo", "phone", "receiveCode"],
            retrievePass
        )
            .then((res: any) => {
                me.isNext = true;
            })
            .catch(() => {});
    }
    // 点击上一步
    onPreviousClick() {
        this.isNext = false;
    }

    // 设置新密码
    onRetrievePassClick() {
        const me = this as any;
        me.isNext = true;
        me.submitFormDataBack(["newPassword", "newPasswordTow"], setPass)
            .then((res: any) => {})
            .catch(() => {});
    }
}
</script>
<style lang="scss" scoped>
@import '~@/assets/sass/login.scss';
</style>