<template>
    <div>
        <template v-for="(item) in data">
            <el-submenu v-if="item.children" :key="item.id" :index="item.id.toString()">
                <template slot="title">{{item.label}}</template>
                <LayoutMainTreeItem :data="item.children"></LayoutMainTreeItem>
            </el-submenu>
            <el-menu-item :key="item.id" :index="item.path" v-else @click="open(item)">{{item.label}}</el-menu-item>
        </template>
    </div>
</template>

<script lang='ts'>
import { Component, Prop, Vue } from "vue-property-decorator";
@Component({
    name: "LayoutMainTreeItem"
})
export default class LayoutMainTreeItem extends Vue {
    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data: any;
    // 打开页面
    open(item: any) {
        const me = this as any;
        me.go(item.path, {
            title: item.label
        });
    }
}
</script>
