<template>
    <div>
        <!-- 导航菜单 -->
        <el-menu :default-active="activeMenu">
            <!-- 父级菜单 -->
            <el-menu-item
                class="item-el"
                :key="menuData.id"
                :index="menuData.id.toString()"
            >{{menuData.label}}</el-menu-item>
            <!-- 子菜单 -->
            <item :data="menuData.children"></item>
        </el-menu>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop } from "vue-property-decorator";
import item from "./Item.vue";
// 菜单超过三级就会在左侧显示导航菜单
@Component({
    name: "LayoutMainTreePanel",
    components: {
        item
    }
})
export default class SystemControlGrid extends Vue {
    // 数据源
    @Prop({
        default: function () {
            return {};
        }
    })
    menuData: any;
    // 获取当前选中选项
    get activeMenu() {
        // 因为是最后一级，所以可以根据路由名称来确定当前激活项
        return this.$route.name;
    }
}
</script>
<style lang="scss" scoped>
.item-el {
    height: 40px;
    line-height: 40px;
    background-color: $navigation-active-font-color;
    color: $navigation-font-color;
    padding: 0 0 0 24px;
}
::v-deep.el-menu {
    border: 0;
    .el-menu-item {
        &.is-active {
            color: $navigation-active-font-color;
            background-color: $navigation-popup-hover-background-color;
        }
    }
}
</style>