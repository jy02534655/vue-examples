<template>
    <!-- 弹窗
        api https://element.eleme.cn/#/zh-CN/component/dialog
        class="dialog" 通用css（如无必要请勿修改）
        :title="title" 标题
        :visible.sync="isShow" 弹窗是否显示（请勿修改）
        :close-on-click-modal="false" 是否可以通过点击 modal 关闭Dialog（请勿修改）
        @close="onDialogClose" Dialog关闭的回调（请勿修改）
    -->
    <el-dialog
        class="dialog"
        :title="title"
        :visible.sync="isShow"
        :close-on-click-modal="false"
        @close="onDialogClose"
    >
        <!-- 表单
            api https://element.eleme.cn/#/zh-CN/component/form
            ref="form" 必须（如无必要请勿修改）
            class="form-bwrap form-layer-top" 布局样式（如无必要请勿修改）
            labelPosition="top" 表单域标签的位置（如无必要请勿修改）
            :model="formData" 表单数据对象（如无必要请勿修改）
            :rules="rules" 表单验证规则（如无必要请勿修改）
        -->
        <el-form
            ref="form"
            class="form-bwrap form-layer-top"
            labelPosition="top"
            :model="formData"
            :rules="rules"
        >
            <!-- 表单组件
               prop="parentid" 对应formData与rules中parentid配置
            -->
            <el-form-item
                label="上级菜单:"
                prop="parentid"
            >
                <!--
                    自定义下拉树组件
                    源码位于components/input/treeSelect
                    v-model="formData.parentid" 绑定值
                    :styles="treeStyles" el-select样式
                    :selectParams="selectParams" 下拉树参数，几乎支持el-tree所有的API
                    :treeParams="treeParams" tree配置
                    :treeData="treeData" 数据源
                    :disabled="isEdit" 编辑时禁止修改
                -->
                <zb-tree-select
                    v-model="formData.parentid"
                    :styles="treeStyles"
                    :selectParams="selectParams"
                    :treeParams="treeParams"
                    :treeData="treeData"
                    :disabled="isEdit"
                />
            </el-form-item>
            <el-form-item
                label="编码:"
                prop="code"
            >
                <!--
                    输入组件
                    v-model="formData.code" 绑定值
                    clearable 是否可清空（如果需求未做说明，此配置为默认配置）
                    maxlength="20" 最大输入长度（如果需求未做说明，此配置为默认配置）
                    placeholder="请输入菜单编码" 输入框占位文本（必须配置提示语）
                -->
                <el-input
                    v-model="formData.code"
                    clearable
                    maxlength="20"
                    placeholder="请输入菜单编码"
                ></el-input>
            </el-form-item>
            <el-form-item
                label="名称:"
                prop="name"
            >
                <el-input
                    v-model="formData.name"
                    clearable
                    maxlength="20"
                    placeholder="请输入菜单名称"
                ></el-input>
            </el-form-item>
            <el-form-item
                label="类型:"
                prop="type"
            >
                <!--
                    下拉组件
                    v-model="formData.type" 绑定值
                    placeholder="请选择所属类型" 输入框占位文本（必须配置提示语）
                    :disabled="isEdit" 编辑时禁止修改
                -->
                <el-select
                    v-model="formData.type"
                    placeholder="请选择所属类型"
                    :disabled="isEdit"
                >
                    <el-option
                        v-for="item in menuTypeData"
                        :key="item.id"
                        :label="item.name"
                        :value="item.value"
                    ></el-option>
                </el-select>
            </el-form-item>
            <el-form-item
                label="访问地址:"
                prop="url"
            >
                <el-input
                    v-model="formData.url"
                    clearable
                    maxlength="40"
                    placeholder="请输入访问地址"
                ></el-input>
            </el-form-item>
            <el-form-item
                label="图标:"
                prop="icon"
            >
                <el-input
                    v-model="formData.icon"
                    clearable
                    maxlength="20"
                    placeholder="请填写图标名称"
                ></el-input>
            </el-form-item>
            <el-form-item
                label="数据权限:"
                prop="perms"
            >
                <el-input
                    v-model="formData.perms"
                    clearable
                    maxlength="20"
                    placeholder="请输入数据权限"
                ></el-input>
            </el-form-item>
            <el-form-item
                label="排序:"
                prop="orderNum"
            >
                <!--
                    计数器
                    v-model="formData.orderNum" 绑定值
                    :min="1" 最小值
                    :max="99" 最大值
                    :precision="0" 数值精度
                    placeholder="请设置显示排序" 输入框占位文本（必须配置提示语）
                -->
                <el-input-number
                    v-model="formData.orderNum"
                    :min="1"
                    :max="99"
                    :precision="0"
                    placeholder="请设置显示排序"
                ></el-input-number>
            </el-form-item>
        </el-form>
        <!-- 弹窗底部配置 -->
        <div slot="footer">
            <!-- 取消按钮
                @click="onDialogClose" 点击关闭弹窗（如无必要请勿修改）
            -->
            <el-button @click="onDialogClose">取 消</el-button>
            <!-- 确定按钮
                class="btn-confirm" 按钮样式（如无必要请勿修改）
                @click="onSubmit" 点击提交数据（如无必要请勿修改）
            -->
            <el-button
                class="btn-confirm"
                @click="onSubmit"
            >确 定</el-button>
        </div>
    </el-dialog>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { Getter, Action } from "vuex-class";
// 用于处理弹窗表单交互逻辑的mixin类
import { mixinDialogForm } from "@/mixin/dialog/Form";
// 用于配置下拉树组件的mixin类（按需引入）
import { mixinTreeConfig } from "@/mixin/tree/Config";
@Component({
    name: "PurviewMenuEdit",
    mixins: [mixinDialogForm, mixinTreeConfig]
})
export default class PurviewMenuEdit extends Vue {
    // 新增时调用方法
    @Action("purview/add") itemAdd: any;
    // 编辑时调用方法
    @Action("purview/edit") itemEdit: any;
    // 下拉树数据源-存储于vuex-getter中的数据
    @Getter("purview/bigTree") treeData: any;

    // 请求类型数据的方法
    @Action("sharing/menuType") getMenuType: any;
    // 请求类型数据源-存储于vuex-getter中的数据
    @Getter("sharing/menuType") menuTypeData: any;
    // 编辑时触发
    // data 弹窗父页面传递过来的数据
    // 这里是一整行数据,根据具体接口去写具体的交互逻辑
    init(data: any) {
        const me = this as any;
        // 下拉框数据不支持int类型，需要转换一下
        data.type = data.type.toString();
        // 显示数据
        me.formData = Object.assign({}, me.formData, data);
    }

    // 页面初始化时
    created() {
        // 请求类型数据
        this.getMenuType();
    }

    // 如果在弹窗关闭时有特殊逻辑需要处理，可以写在这里面
    closeBefore() {}

    // 下拉树选择器配置
    selectParams: object = {
        clearable: true,
        placeholder: "请选择上级菜单"
    };

    // 表单数据源
    // 每个字段都需要定义，避免出现未知bug
    formData: any = {
        parentid: "",
        code: "",
        name: "",
        type: "",
        url: "",
        orderNum: "",
        perms: "",
        icon: ""
    };
    // 表单验证规则
    // 参考https://element.eleme.cn/#/zh-CN/component/form
    rules: any = {
        parentid: [
            {
                required: true,
                message: "请选择上级菜单"
            }
        ],
        code: [
            {
                required: true,
                message: "请输入菜单编码"
            }
        ],
        name: [
            {
                required: true,
                message: "请输入菜单名称"
            }
        ],
        orderNum: [
            {
                required: true,
                message: "请设置显示排序"
            }
        ],
        type: [
            {
                required: true,
                message: "请选择所属类型"
            }
        ]
    };
    // 标题
    get title() {
        // 根据编辑还是修改动态设值标题
        return (this as any).isEdit ? "修改菜单" : "新增菜单";
    }
}
</script>