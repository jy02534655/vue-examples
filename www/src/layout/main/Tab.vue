<template>
    <div class="tabs-container">
        <!-- 右键菜单 -->
        <contextmenu :visible.sync="contextmenuFlag" :x="contentmenuX" :y="contentmenuY">
            <contextmenu-list
                :menulist="tagName === '/index' ? contextmenuListIndex : contextmenuList"
                @rowClick="contextmenuClick"
            />
        </contextmenu>
        <el-tabs
            class="multiple-page-sort"
            :value="current"
            type="card"
            @tab-click="handleClick"
            @tab-remove="handleTabRemove"
            @contextmenu.native="handleContextmenu"
        >
            <el-tab-pane
                v-for="page in opened"
                :key="page.fullPath"
                :name="page.fullPath"
                :closable="isTabClosable(page)"
            >
                <span slot="label">
                    {{page.title||page.meta.title}}
                    <!-- 这里必须要中断向上抛出事件，否则刷新网页后当前选项卡刷新功能不可用 -->
                    <i
                        class="el-icon-refresh"
                        v-if="current==page.fullPath"
                        @click.stop="reload(page)"
                    ></i>
                </span>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import Contextmenu from "../contextmenu/";
import ContextmenuList from "../contextmenu/list";
import Sortable from "sortablejs";
export default {
    name: "LayoutMainTab",
    components: {
        Contextmenu,
        ContextmenuList
    },
    data() {
        return {
            contextmenuFlag: false,
            contentmenuX: 0,
            contentmenuY: 0,
            // 点击首页右键菜单项
            contextmenuListIndex: [
                {
                    icon: "el-icon-circle-close",
                    title: "关闭全部",
                    value: "all"
                }
            ],
            // 普通页面右键菜单项
            contextmenuList: [
                { icon: "el-icon-back", title: "关闭左侧", value: "left" },
                { icon: "el-icon-right", title: "关闭右侧", value: "right" },
                { icon: "el-icon-close", title: "关闭其它", value: "other" },
                {
                    icon: "el-icon-circle-close",
                    title: "关闭全部",
                    value: "all"
                }
            ],
            tagName: "/index",
            isSort: false
        };
    },
    computed: {
        ...mapState("page", ["opened", "current"])
    },
    mounted() {
        // 支持选项卡拖拽排序
        const el = document.querySelectorAll(
            ".multiple-page-sort .el-tabs__nav"
        )[0];
        Sortable.create(el, {
            onEnd: (evt) => {
                const { oldIndex, newIndex } = evt;
                // console.log(oldIndex, newIndex, "弹窗提升");
                // if (oldIndex == newIndex) {
                // }
                this.openedSort({ oldIndex, newIndex });
            }
        });
    },
    methods: {
        ...mapActions("page", [
            "close",
            "closeLeft",
            "closeRight",
            "closeOther",
            "closeAll",
            "openedSort",
            "reload"
        ]),
        /**
         * @description 计算某个标签页是否可关闭
         * @param {Object} page 其中一个标签页
         */
        isTabClosable(page) {
            return page.name !== "index";
        },
        /**
         * @description 右键菜单功能点击
         * @param {Object} event 事件
         */
        handleContextmenu(event) {
            const me = this;
            let target = event.target;
            // fix https://github.com/-projects/-admin/issues/54
            let flag = false;
            if (target.className.indexOf("el-tabs__item") > -1) {
                flag = true;
            } else if (
                target.parentNode.className.indexOf("el-tabs__item") > -1
            ) {
                target = target.parentNode;
                flag = true;
            }
            if (flag) {
                event.preventDefault();
                event.stopPropagation();
                me.contentmenuX = event.clientX;
                me.contentmenuY = event.clientY;
                me.tagName = target.getAttribute("aria-controls").slice(5);
                me.contextmenuFlag = true;
            }
        },
        /**
         * @description 右键菜单的 row-click 事件
         * @param {String} command 事件类型
         */
        contextmenuClick(command) {
            this.handleControlItemClick(command, this.tagName);
        },
        /**
         * @description 接收点击关闭控制上选项的事件
         * @param {String} command 事件类型
         * @param {String} tagName tab 名称
         */
        handleControlItemClick(command, tagName = null) {
            const me = this;
            if (tagName) {
                me.contextmenuFlag = false;
            }
            const params = { pageSelect: tagName };
            switch (command) {
                case "left":
                    me.closeLeft(params);
                    break;
                case "right":
                    me.closeRight(params);
                    break;
                case "other":
                    me.closeOther(params);
                    break;
                case "all":
                    me.closeAll();
                    break;
                default:
                    // me.$message.error("无效的操作");
                    break;
            }
        },
        /**
         * @description 接收点击 tab 标签的事件
         * @param {object} tab 标签
         * @param {object} event 事件
         */
        handleClick(tab) {
            // 找到点击的页面在 tag 列表里是哪个
            const page = this.opened.find((page) => page.fullPath === tab.name);
            const { name, params, query } = page;
            // 标识当前不需要重载数据
            params.isUp = 0;
            if (page) this.$router.push({ name, params, query });
        },
        /**
         * @description 点击 tab 上的删除按钮触发这里
         * @param {String} tagName tab 名称
         */
        handleTabRemove(tagName) {
            this.close({ tagName });
        }
    }
};
</script>


<style lang="scss">
.tabs-container {
    ::v-deep.el-tabs__header {
        margin: 0;
        border-bottom: 1px solid rgba(63, 120, 255, 0.5);
        overflow: hidden;
        .el-tabs__item {
            border: 0;
            &.is-active {
                cursor: default;
            }
            .el-icon-close,
            .el-icon-refresh {
                cursor: pointer;
                &:hover {
                    color: $default-hint-color;
                    transform: scale(1.2);
                    background-color: transparent;
                }
            }
        }
    }
}
// 激活时候的面板样式
</style>



