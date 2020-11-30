import Vue from 'vue'
import store from '@/store/index'
import setting from '@/setting'
import {
    Component
} from 'vue-property-decorator';
// 注册路由钩子，避免ts无法触发
Component.registerHooks([
    'beforeRouteEnter',
    'beforeRouteLeave',
    'beforeRouteUpdate'
]);

import util from '@/utils/index'
import cookies from '@/utils/store/cookies'
// 全局混入方法
Vue.mixin({
    methods: {
        /**
         * 跳转到新页面
         *
         * @param {*} name 目标视图name
         * @param {*} params 参数
         * @param {*} [{
         *  isUp = 0, // 是否重载数据，一般用于从目标选项卡页面返回到菜单页
         *  isClearDB = false // 是否需要清空目标页面数据缓存,用于处理目标选项卡已经打开但是需要二次更新数据的情况
         * }={}]
         */
        go(name: string, params: any, { isUp = 0, isClearDB = false }: any = {}) {
            const me = this;
            if (name === '#') {
                return
            }
            if (util.linkVerify(name)) {
                // window.location.href = name;
                const token = cookies.get(setting.tokenName);
                window.open(`${name}?token=${token}`)
            } else {
                // 处理特殊逻辑
                // 假如目标页面path是MoneyBatchInfo@list，需要特殊处理
                // 这里用于支持特殊的缓存逻辑
                const list = name.split("@");
                if (list.length > 1) {
                    params.id = list[1];
                    name = list[0]
                }
                // 记录当前页面路由名称，用于返回
                params.baseUrl = me.$route.name;
                // 默认标识当前不需要重载数据
                params.isUp = isUp;
                if (isClearDB) {
                    // 标识当前是否需要清空目标页面数据缓存
                    const id = params.id || '';
                    store.dispatch('db/set', { path: `$page.${name}${id}`, value: null })
                }
                me.$router.push({
                    name,
                    params
                });
            }
        }
    }
})