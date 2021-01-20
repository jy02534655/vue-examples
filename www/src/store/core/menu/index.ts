import {
    getSiderBar
} from "@/api/core/system";
import store from '@/utils/store/cache'
import util from "@/utils/index";
import { construct } from "@aximario/json-tree";
import { set } from "@/store/utils/mutations";
import { dbSet, dbGet } from "@/store/utils/action";
const getDBPath = function (level: any) {
    let name = '';
    switch (level) {
        case 1:
            name = "topActivate"
            break;
        case 2:
            name = "secondActivate"
            break;
        default:
    }
    const path = `menu.${name}`;
    return { name, path };
};
export default {
    namespaced: true,
    state: {
        // 权限数据
        access: [],
        // 菜单数据
        aside: [],
        // 选中的顶级菜单
        topActivate: {},
        // 选中的次级菜单
        secondActivate: {}
    },
    actions: {
        dbSet,
        dbGet,
        /**
         * 请求用户权限数据
         * @param {Object} context
         */
        async accessLoad(context: any) {
            store.loadCacheDataByFun(context, 'aside', getSiderBar, context.rootState.account.info.id, {
                mutationName: 'aside', disposeItem: function (item: any) {
                    // 在这里处理数据，避免改动主容器代码
                    item.label = item.name;
                    item.path = item.url;
                    item.webPerms = item.url;
                }
            });
        },
        // 获取当前激活菜单数据
        getActiveMenu({
            commit,
            dispatch
        }: any, level: any = 1) {
            const { name, path } = getDBPath(level);
            if (name) {
                dispatch('dbGet', {
                    path
                }).then((data: any) => {
                    commit('set', { name, data });
                })
            }
        },
        // 存储当前激活菜单数据
        setActiveMenu({
            commit,
            dispatch
        }: any, value: any) {
            const { name, path } = getDBPath(value.level)
            if (name) {
                // 设置数据
                dispatch('dbSet', {
                    path,
                    value
                })
                commit('set', { name, data: value });
            }
        }
    },
    getters: {
        // 权限数据
        access(state: any) {
            return state.access;
        },
        // 菜单数据
        aside(state: any) {
            // console.log(state.aside);
            return state.aside;
        },
        // 选中的顶级菜单
        topActivate(state: any) {
            return state.topActivate;
        },
        // 选中的次级菜单
        secondActivate(state: any) {
            console.log(state.secondActivate);
            return state.secondActivate;
        }
    },
    mutations: {
        set,
        aside(state: any, params: any) {
            const treeData = construct(params.data, {
                pid: 'parentid'
            });
            state.access = treeData;
            // 数据新增层级
            util.eachTree(treeData);
            // 过滤掉权限数据
            state.aside = util.queryTree(treeData, function (item: any) {
                return [0, 1, 2].includes(item.type);
            }, {
                // 按orderNum排序
                orderBy: 'orderNum'
            });
        }
    }
}