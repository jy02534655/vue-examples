<template>
    <!-- 增删改查 -->
    <el-dialog
        width="480px"
        title="修改密码"
        :visible.sync="isShow"
        :close-on-click-modal="false"
        @close="onDialogClose"
    >
        <el-form
            ref="form"
            class="form-layer-top form-bwrap"
            labelPosition="top"
            :model="formData"
            :rules="rules"
        >
            <!-- 在这里加这个是为了禁用谷歌浏览器的自动填充功能，通过css把这个控件隐藏掉 -->
            <el-input
                type="password"
                name="password"
                class="passHide"
            ></el-input>
            <el-form-item
                label="旧密码:"
                prop="oldPassword"
                class="bg-item"
            >
                <zb-pass
                    v-model="formData.oldPassword"
                    clearable
                    autocomplete="off"
                    maxlength="16"
                    placeholder="请输入旧密码"
                ></zb-pass>
            </el-form-item>
            <el-form-item
                label="新密码:"
                prop="newPassword"
                class="bg-item"
            >
                <zb-pass
                    v-model="formData.newPassword"
                    maxlength="16"
                    placeholder="请输入新密码"
                    clearable
                ></zb-pass>
            </el-form-item>
            <el-form-item
                label="重复新密码:"
                prop="newPasswordTow"
                class="bg-item"
            >
                <zb-pass
                    v-model="formData.newPasswordTow"
                    maxlength="16"
                    placeholder="请输入重复新密码"
                    clearable
                ></zb-pass>
            </el-form-item>
        </el-form>
        <div slot="footer">
            <el-button @click="onDialogClose">取 消</el-button>
            <el-button
                class="btn-confirm"
                @click="onSubmit"
            >确 定</el-button>
        </div>
    </el-dialog>
</template>
<script lang="ts">
import { Component, Vue, Watch } from "vue-property-decorator";
import { Action, Getter } from "vuex-class";
import { mixinDialogForm } from "@/mixin/dialog/Form";
import valid from "@/utils/valid";
@Component({
    name: "Pass",
    mixins: [mixinDialogForm]
})
export default class Pass extends Vue {
    @Action("account/updatePassWord") itemEdit: any;
    @Getter("account/info") info: any;
    @Getter("defPass") defPass: any;
    @Watch("info", { immediate: true })
    updateInfo(data: any) {
        this.formData.userName = data.userName;
    }
    isEdit: boolean = true;
    formData: any = {
        userName: "",
        oldPassword: "",
        newPassword: "",
        newPasswordTow: ""
    };
    rules: any = {
        oldPassword: [{ required: true, message: "请输入旧密码" }],
        newPassword: [
            { required: true, message: "请输入新密码" },
            { validator: valid.pass },
            { validator: this.newPassword }
        ],
        newPasswordTow: [
            { required: true, message: "请输入重复新密码" },
            {
                validator: this.passwordTow
            }
        ]
    };
    // 判断新旧密码是否相同
    newPassword(rule: any, value: any, callback: Function) {
        let meaasge = "";
        if (this.formData.oldPassword == value) {
            meaasge = "新密码和旧密码不能一样!";
        } else if (value == this.defPass) {
            callback("新密码密码不能和默认密码一样");
        }
        meaasge ? callback(meaasge) : callback();
    }
    // 判断密码是否相同
    passwordTow(rule: any, value: any, callback: Function) {
        let meaasge = "";
        if (this.formData.newPassword != value) {
            meaasge = "新密码和重复密码不一致!";
        }
        meaasge ? callback(meaasge) : callback();
    }
}
</script>

<style lang="scss" scoped>
.passHide {
    position: absolute;
    top: -1000px;
    z-index: -99999;
}
</style>
