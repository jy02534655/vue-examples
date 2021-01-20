<template>
    <div class="bg-container bv">
        <toobar></toobar>
        <tabToobar></tabToobar>
        <div class="b1 bg-main bh">
            <!-- 如果有第三级菜单数据，则显示树形导航栏 -->
            <template v-if="topActivate.children">
                <div
                    class="collapse-panel"
                    v-if="isCollapse"
                >
                    <div class="title"></div>
                </div>
                <treePanel
                    class="left-container"
                    v-else
                    :menuData="topActivate"
                ></treePanel>
                <!-- 折叠按钮 -->
                <div class="bv bc btn-el">
                    <!-- 点击切换折叠状态 -->
                    <el-button
                        class="btn-contractility"
                        @click="isCollapse=!isCollapse"
                    >
                        <i :class="isCollapse?'el-icon-arrow-right':'el-icon-arrow-left'"></i>
                    </el-button>
                </div>
            </template>
            <div class="main-container bv b1">
                <!--
                    keep-alive缓存是根据页面的name来缓存的，<router-view :key="key" />如果这样配置

                    在关闭选项卡时，会出现页面缓存无法清除，重复创建页面缓存的情况，这里我们需要在关闭选项卡时手动销毁页面来达到清除页面缓存的目的。

                    通过vuex创建一个全局的keepAlive对象，里面存放需要手动销毁的页面fullPath(去掉/)集合，在updateExcludeAlive监听中实现了此功能
                -->
                <keep-alive :include="keepAlive">
                    <!--
                        如果不指定key,不同路由使用相同页面时，页面有且只有一个，相互之间数据共享，这显然不能满足在tab选项卡中实现数据新增、编辑等操作的需求

                        这里指定key为路由的fullPath(去掉/)，就能保证每个页面都是独立的，数据私有不共享，配合keep-alive缓存能得到很好的用户体验
                    -->
                    <router-view :key="key" />
                </keep-alive>
            </div>
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Watch } from "vue-property-decorator";
import { Action, Getter } from "vuex-class";
import toobar from "./Toobar.vue";
import tabToobar from "./Tab.vue";
import treePanel from "./tree/Panel.vue";
import { replace, find, isEmpty, remove } from "lodash";
@Component({
    name: "LayoutHome",
    components: {
        toobar,
        tabToobar,
        treePanel
    }
})
export default class LayoutHome extends Vue {
    // 当前激活菜单
    @Getter("menu/topActivate") topActivate: any;
    // 选中的次级菜单
    @Getter("menu/secondActivate") secondActivate: any;

    // 需要缓存的页面
    @Getter("page/keepAlive") keepAlive: any;
    // 清空需要动态清除缓存的页面集合
    @Action("page/excludeAliveClean") excludeAliveClean: any;
    // 需要动态清除缓存的页面集合
    @Getter("page/excludeAlive") excludeAlive: any;
    // 监听需要动态清除缓存的页面集合
    @Watch("excludeAlive")
    updateExcludeAlive(v: any) {
        const me = this as any;
        // 判断是否空数组，避免死循环
        if (!isEmpty(v)) {
            // 遍历清除缓存
            v.forEach((name: any) => {
                // 在前视图的子视图中查找是否存在动态清除缓存的页面
                const item = find(me.$children, (item: any) => {
                    return item.$vnode && item.$vnode.key == name;
                });
                if (item) {
                    // 如果存在则销毁视图来清除缓存
                    // 需要先从keep-alive缓存中清除数据，避免下次使用时无法缓存
                    const { parent } = item.$vnode,
                        // 缓存组件列表
                        cache = parent.componentInstance.cache,
                        // 缓存组件key列表
                        keys = parent.componentInstance.keys;
                    remove(keys, (data) => {
                        return data == name;
                    });
                    delete cache[name];
                    // 销毁组件
                    item.$destroy();
                    // console.log(keys);
                }
            });
            // 清空需要动态清除缓存的页面集合
            me.excludeAliveClean();
        }
    }
    get key() {
        // 使用路由path作为key
        // 在选项卡中打开子页面时可以保证数据独立，并且可以缓存页面
        return replace(this.$route.fullPath, /\//g, "");
    }
    /**
     * 第一次进入或从其他组件对应路由进入时触发
     * 用户登录成功后会触发此方法
     *
     * @param {*} to
     * @param {*} from
     * @param {*} next
     */
    beforeRouteEnter(to: any, from: any, next: any) {
        next((instance: any) => {
            // console.log("用户权限校验成功,初始化");
            const store = instance.$store;
            // console.log("openedLoad");
            // 读取已打开选项卡缓存
            store.dispatch("page/openedLoad").then(() => {});
            // 读取缓存的顶级菜单
            store.dispatch("menu/getActiveMenu");
            // 读取用户信息
            store.dispatch("menu/getActiveMenu", 2);
            // 获取用户基础信息
            store.dispatch("account/load").then(() => {
                // 请求用户权限数据
                // todo 检查缓存菜单是否有权限
                store.dispatch("menu/accessLoad");
            });
        });
    }

    /**
     * 在同一组件对应的多个路由间切换时触发
     * 内部页面切换时触发
     *
     * @param {*} to
     * @param {*} from
     * @param {*} next
     */
    beforeRouteUpdate(to: any, from: any, next: any) {
        // console.log("内部路由切换,处理选项卡逻辑");
        // 打开对应的选项卡
        this.$store.dispatch("page/open", to);
        next();
    }
    // 是否折叠
    isCollapse: boolean = false;
}
</script>
<style lang="scss" scoped>
.bg-container {
    height: 100vh;
    .bg-main {
        overflow: hidden;
        background-color: $bg-main-background-color;
    }
    .collapse-panel,
    .left-container {
        margin: 16px 0 0 0;
        background-color: $container-background-color;
    }
    .collapse-panel {
        width: $navigation-left-collapse-width;
        .title {
            background-color: $navigation-active-font-color;
            width: 24px;
            height: 40px;
        }
    }
    .left-container {
        width: $navigation-left-width;
        overflow: auto;
    }
    .main-container {
        padding: 16px 25px 0 25px;
        overflow: auto;
    }
}
.btn-el {
    position: relative;
    .btn-contractility {
        position: absolute;
        left: 0;
        width: 19px;
        height: 60px;
        border-radius: 0 10px 10px 0;
    }
}
</style>
<style></style>
