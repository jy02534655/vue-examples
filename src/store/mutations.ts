import { MutationTree } from 'vuex'

export const mutations: MutationTree<any> = {
    // 用于action成功后设置数据,数据不会被处理
    set(state: any, { name, value }: any = {}) {
        state[name] = value;
    }
}
