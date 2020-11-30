import { Module } from 'vuex'
import { getters } from './getter'
import { mutations } from './mutations'
import state from './state'

export const uplist: Module<any, any> = {
    namespaced: true,
    state,
    getters,
    mutations
}
export default uplist