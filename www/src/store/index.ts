import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'
import state from './state'
// 核心模块
import db from './core/db'
import page from './core/page'
import account from './core/account'
import menu from './core/menu'
// 权限
import {
    purview
} from './core/purview'
// 通用数据
import {
    sharing
} from './sharing/index'
// 更新列表
import { uplist } from './uplist'

Vue.use(Vuex)

export default new Vuex.Store({
    getters,
    state,
    modules: {
        db,
        page,
        account,
        menu,
        purview,
        sharing,
        uplist
    }
})