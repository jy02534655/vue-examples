import { MutationTree } from 'vuex'
export const mutations: MutationTree<any> = {
    isUp(state: any, name: any) {
        state[name] = !state[name];
    }
}
