import { Module } from 'vuex'
import { getters } from './getter'
import { actions } from './action'
import { mutations } from './mutations'
import state from './state'

export const purview: Module<any, any> = {
    namespaced: true,
    state,
    getters,
    actions,
    mutations
}
export default purview