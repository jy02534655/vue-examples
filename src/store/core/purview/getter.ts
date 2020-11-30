import { GetterTree } from 'vuex'
export const getters: GetterTree<any, any> = {
    // 树形数据
    tree(state) {
        return state.tree;
    },
    // 新增/编辑菜单时选择父级菜单
    bigTree(state, getters) {
        return [
            {
                id: 0,
                name: "根节点",
                children: getters.tree
            }
        ];
    }
}