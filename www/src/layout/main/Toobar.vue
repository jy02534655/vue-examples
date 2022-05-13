<template>
    <div class="bh bbetween top-container">
        <!-- 左侧标题模块 -->
        <div class="bh bstart left">
            <div
                class="img-logo bg-contain milieu-tag"
                :class="`${milieuTag}-tag`"
            ></div>
            <div class="log-text">
                <div>{{ settingTitle }}</div>
                <div class="sm">{{ settingSubtitle }}</div>
            </div>
        </div>
        <!-- 中间导航模块 -->
        <div class="middle">
            <zb-scroll ref="scroll">
                <el-menu
                    mode="horizontal"
                    :default-active="activeMenu"
                >
                    <el-menu-item
                        v-for="item of menuData"
                        :key="item.id"
                        :index="item.id.toString()"
                        @click="open(item)"
                    >{{ item.label }}</el-menu-item>
                </el-menu>
            </zb-scroll>
        </div>
        <!-- 右侧用户信息模块 -->
        <div class="bh bend right">
            <el-button
                class="btn-text"
                @click="setDialogHidden(false)"
            >
                <div class="bh bstart">
                    <div class="ico-user bg-contain"></div>
                    <span class="fz_15">{{ userInfo.username }}</span>
                </div>
            </el-button>
            <div class="segmentation"></div>
            <el-button
                class="btn-text logout-el"
                @click="logout"
            >
                <div class="bh bstart">
                    <div class="ico-loginout bg-contain"></div>
                    <span class="fz_15">退出</span>
                </div>
            </el-button>
        </div>
        <!-- 修改密码 -->
        <dialogForm
            ref="dialogForm"
            @submitSuccess="logout"
            @closeDialog="onCloseDialog"
        ></dialogForm>
    </div>
</template>

<script lang="ts">
import { Component, Vue, Watch } from "vue-property-decorator";
import { Action, Getter } from "vuex-class";
import { mixinDialogParent } from "@/mixin/dialog/Parent";
import { mixinNavigation } from "@/layout/mixin/Navigation";
import dialogForm from "@/views/Pass.vue";
import zbScroll from "@/components/scroll/Home.vue";
import setting from "@/setting";

@Component({
    name: "LayoutMainToobar",
    mixins: [mixinDialogParent, mixinNavigation],
    components: {
        dialogForm,
        zbScroll
    }
})
export default class LayoutMainToobar extends Vue {
    settingTitle = setting.title;
    settingSubtitle = setting.subtitle;

    // 退出登录
    @Action("account/logout") logout: any;

    // 当前激活菜单
    @Getter("menu/topActivate") activate: any;
    // 环境标识
    @Getter("milieuTag") milieuTag: any;
    // 用户信息
    @Getter("account/info") userInfo: any;
    // 可用菜单数据
    @Getter("menu/aside") menuData: any;
    // 检查是否提示用户修改密码
    @Getter("account/hasWarn") hasWarn: any;
    @Watch("hasWarn", { immediate: true })
    updateHasWarn(v: any) {
        if (v) {
            const me = this as any;
            me.$confirm(
                "你当前使用的密码属于初始密码，是否修改密码？",
                "提示",
                {
                    confirmButtonClass: "btn-blue"
                }
            )
                .then(() => {
                    me.setDialogHidden(false);
                })
                .catch(() => {});
        }
    }

    get routeName() {
        return this.$route.name;
    }
    @Watch("routeName")
    update(v: any) {
        const me = this as any,
            item = me.getParentItemByName(v);
        if (item) {
            me.activeMenu = item.id.toString();
            me.setActiveMenu(item);
            me.$refs.scroll.scrollToActiveTab();
        }
    }
}
</script>
<style lang="scss" scoped>
// @include img-list("~@/assets/images/", "logo");
@include ico-list("~@/assets/images/ico/", "user", "loginout");
.top-container {
    @include box-shadow(0px 3px 2px 3px rgba(182, 203, 252, 0.1));
    height: $navigation-top-height;
    background-color: $navigation-top-background-color;

    .middle {
        max-width: calc(100% - 750px);
        // width: calc(100% - 640px) \0;
    }

    //导航菜单
    ::v-deep.el-menu--horizontal {
        border: 0;
        background-color: $navigation-top-background-color;
        // 子元素禁止换行
        & > .el-menu-item,
        & > .el-submenu {
            float: none;
            display: inline-block;
        }
        // 子元素样式
        .el-submenu__title,
        .el-menu-item {
            height: $navigation-top-height;
            line-height: $navigation-top-height;
            color: $navigation-font-color;
            font-size: $navigation-top-font-size;
            &:hover {
                background-color: mix(
                    #fff,
                    $navigation-top-background-color,
                    10%
                );
            }
            &:focus {
                background-color: transparent;
            }
        }
        //激活样式
        .el-submenu.is-active .el-submenu__title,
        .el-menu-item.is-active {
            color: $navigation-active-font-color;
            border: 0;
            &:after {
                content: "";
                width: calc(100% - 40px);
                display: block;
                border-bottom: 1px solid $navigation-active-font-color;
                bottom: 3px;
                position: absolute;
            }
            .el-submenu__icon-arrow {
                color: $navigation-active-font-color;
            }
        }
        //展开折叠按钮
        .el-submenu__icon-arrow {
            color: $navigation-font-color;
        }
    }
}
//导航弹出层
.el-menu {
    .el-menu-item {
        color: $navigation-popup-font-color;
        &:hover {
            @include box-shadow(0px 3px 2px 3px rgba(182, 203, 252, 0.1));
            background: $navigation-popup-hover-background-color;
            color: $navigation-active-font-color;
        }
    }
}

.img-logo {
    width: 38px;
    height: 38px;
    margin: 0 22px;
}
.log-text {
    color: #fff;
    font-size: 18px;
    padding: 8px 0;
    width: auto;
    .sm {
        font-size: 12px;
    }
}

.right {
    .ico-user {
        width: 20px;
        height: 20px;
        margin-right: 10px;
    }
    .segmentation {
        width: 1px;
        height: 20px;
        background-color: #727f8a;
        margin: 0 10px;
    }
    .post-select {
        ::v-deep.el-input__inner {
            border: 0;
            background-color: transparent;
            color: $navigation-font-color;
            text-align: center;
        }
    }
    .logout-el {
        margin-right: 24px;
        .ico-loginout {
            width: 20px;
            height: 18px;
            margin-right: 7px;
        }
    }
}
</style>
