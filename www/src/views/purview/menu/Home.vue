<template>
    <!-- 直接复制html代码即可 -->
    <div class="container-grid">
        <zb-header-search
            ref="searchHeader"
            :valueTransform="enquiryData.valueTransform"
            :rule="enquiryData.inputs"
            :btns="enquiryData.btns"
            :btnsData="permissionsData"
            :searchBtn="enquiryData.searchBtn"
            @search='onQueryTreeClick'
        ></zb-header-search>
        <div class="bh bend">
            模块数：{{countData.mokuai}}个&emsp;&emsp;
            菜单数：{{countData.caidan}}个&emsp;&emsp;
            按钮数：{{countData.anniu}}个&emsp;&emsp;
        </div>
        <!-- 树形列表
            ref="xTable"  必须（请勿修改）
            row-id="id" 数据唯一主键
            v-bind="gridConfig" 列表配置-必须（请勿修改）
            :data="tableList.data" 列表数据源-必须（请勿修改）
            :tree-config="treeConfig" 树形配置-必须（请勿修改）
            :columns="tableList.column" 列表字段配置-必须（请勿修改）
            :rowClassName="tableList.formatRowClass" 处理行样式的方法（如无必要请勿修改）
        -->
        <vxe-grid
            ref="xTree"
            row-id="id"
            v-bind="gridConfig"
            :data="tableList.data"
            :tree-config="treeConfig"
            :columns="tableList.column"
            :rowClassName="tableList.formatRowClass"
        >
            <!--
                操作列
                v-slot:operation="{ row }" 对应
                column配置中的slots: { default: "operation" }
            -->
            <template v-slot:operation="{ row }">
                <template>
                    <!--
                        修改按钮
                        v-if="permissionsData.edit" 有编辑权限才显示
                        @click="showWin(true, row)"
                        true 标识为编辑状态
                        row 传递给弹窗的具体数据(这里是当前行整行数据)
                        第三个参数默认为dialogForm
                        打开ref为dialogForm的表单弹窗，并标识为编辑状态
                        class="btn-site" 按钮样式（如无必要请勿修改）
                     -->
                    <el-button
                        @click="showWin(true, row)"
                        class="btn-site"
                    >修改</el-button>
                    <!--
                        删除按钮
                        v-if="permissionsData.del && !row.children" 有删除权限并且没有下级节点才能删除
                        @click="delList(row.id)" 点击触发删除事件
                        （固定写法,如无必要请勿修改）
                        row.id 传递的参数
                        class="btn-site" 按钮样式（如无必要请勿修改）
                     -->
                    <el-button
                        v-if=" !row.children"
                        @click="delList(row.id)"
                        class="btn-site"
                    >删除</el-button>
                </template>
            </template>
        </vxe-grid>
        <!--
            表单弹窗
            ref="dialogForm" 必须（多个时可定义其他名称）
            @submitSuccess="onSubmitSuccess" 提交数据成功后处理逻辑（如无必要请勿修改）
            @closeDialog="onCloseDialog" 弹窗点击关闭时处理逻辑（如无必要请勿修改）
            如果需要处理关闭弹窗后逻辑，可以定义一个beforecloseDialog方法来处理，参数为弹窗的ref名称
        -->
        <dialogForm
            ref="dialogForm"
            @submitSuccess="onSubmitSuccess"
            @closeDialog="onCloseDialog"
        ></dialogForm>
    </div>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import { Action, Getter } from "vuex-class";
// 用于控制树形列表的mixin类
import { mixinTree } from "@/mixin/Tree";
// 用于控制权限的mixin类
import { mixinAccess } from "@/mixin/Access";
// 用于表单弹窗父容器的mixin类
import { mixinDialogFormParent } from "@/mixin/dialog/FormParent";
import { mixinGridCount } from "@/mixin/grid/Count";
// 表单弹窗组件
import dialogForm from "./Edit.vue";
@Component({
    name: "PurviewMenuHome",
    mixins: [mixinTree, mixinAccess, mixinDialogFormParent, mixinGridCount],
    components: {
        dialogForm
    }
})
export default class PurviewMenuHome extends Vue {
    // 获取数据方法
    @Action("purview/tree") getTree: any;
    // 删除方法
    @Action("purview/del") delItem: any;
    // 数据源-存储于vuex-getter中的数据
    @Getter("purview/tree") treeData: any;

    @Action("purview/count") getCount: any;
    // 查询头配置
    enquiryData: any = {
        searchBtn: {
            condition: ["query"]
        },
        inputs: [
            {
                type: "input",
                field: "name",
                title: "菜单名称"
            }
        ],
        btns: [
            {
                label: "新增",
                class: "btn-blue",
                icon: "el-icon-plus",
                condition: ["add"],
                handleClick: (this as any).onAddClick
            }
        ]
    };
    // 树形列表配置
    tableList: any = {
        /**
         * 字段配置
         * 列表组件基于 https://xuliangzhan_admin.gitee.io/vxe-table/#/table/start/install
         * column配置api https://xuliangzhan_admin.gitee.io/vxe-table/v3/#/grid/api
         */
        column: [
            {
                field: "name",
                title: "菜单名称",
                treeNode: true,
                headerAlign: "center",
                align: "left",
                minWidth: 150
            },
            { field: "code", title: "菜单编码", minWidth: 150 },
            { field: "url", title: "菜单路径", minWidth: 150 },
            { field: "perms", title: "数据权限", minWidth: 150 },
            { field: "sort", title: "排序", width: 100 },
            {
                field: "statusText",
                className: "status-el",
                title: "菜单状态",
                minWidth: 90
            },
            {
                showOverflow: "ellipsis",
                fixed: "right",
                title: "操作",
                slots: { default: "operation" },
                headerAlign: "center",
                align: "left",
                width: 130
            }
        ]
    };
}
</script>

