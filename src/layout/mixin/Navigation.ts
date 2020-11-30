import { Component, Vue } from 'vue-property-decorator';
import { Action } from "vuex-class";
import util from "@/utils/index";
@Component({
})
export class mixinNavigation extends Vue {
    // 存储当前激活菜单数据
    @Action("menu/setActiveMenu") setActiveMenu: any;
    // 可用权限数据
    activeMenu: string = "";
    getParentItemByName(v: any) {
        const me = this as any,
            treeData = me.menuData;
        const item: any = util.findTree(treeData, { path: v });
        if (item) {
            return me.getParentItemById(treeData, item.id);
        }
        return null;
    }
    getParentItemById(treeData: any, id: any) {
        const me = this as any,
            item: any = util.findTree(treeData, { id });
        if (item) {
            id = item.parentid;
            if (!id) {
                return item;
            } else {
                return me.getParentItemById(treeData, id);
            }
        }
        return null;
    }

    // 打开页面
    open(item: any) {
        const me = this as any,
            // 递归获取当前激活页面
            data = me.getActiveView(item);
        me.go(data.path, {
            title: data.label
        });
    }
    // 递归获取当前激活页面
    // 如果有子菜单，找到第一个子菜单
    // 如果子菜单还有子菜单，递归获取
    getActiveView(item: any) {
        let result = item;
        // 获取子菜单数据
        const children = item.children;
        if (children) {
            // 如果子菜单还有子菜单，递归获取
            result = this.getActiveView(children[0]);
        }
        // 存储当前激活菜单数据
        this.setActiveMenu(item);
        return result;
    }
}
