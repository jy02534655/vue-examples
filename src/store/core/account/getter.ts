import { GetterTree } from 'vuex';
export const getters: GetterTree<any, any> = {
    hasWarn(state: any) {
        return state.hasWarn;
    },
    info(state: any) {
        return state.info;
    },
    userPosts(state: any) {
        return state.userPosts;
    },
    selectPosts(state: any) {
        return state.selectPosts || {};
    }
}