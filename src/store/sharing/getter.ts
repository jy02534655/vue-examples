import { GetterTree } from 'vuex'
export const getters: GetterTree<any, any> = {
    // 菜单类型
    menuType(state) {
        return state.menuType;
    }
}