import { Module } from 'vuex'
import { getters } from './getter'
import { actions } from './action'
import state from './state'

export const account: Module<any, any> = {
    namespaced: true,
    state,
    getters,
    actions
}
export default account