import store from "@/utils/store/cache"
import { tree, add, edit, del, count } from '@/api/core/purview';
export const actions = {
    // 树形数据
    async tree(context: any, isReLoad = false) {
        // 不直接返回数据，而是把数据缓存到vuex-state中
        // 再通过vuex-mutations处理数据
        // 最后用vuex-getter获取数据
        // context 固定写法
        // 'tree' vuex-state中存储名称
        // tree 请求数据方法
        // null 默认为空 请求数据参数 这里没有参数
        // mutationName: 'tree' 默认为set
        //   指定vuex-mutations中那个方法来处理数据
        // isReLoad: isReLoad 默认否
        //   是否清空vuex-state缓存刷新数据
        store.loadCacheDataByFun(context, 'tree', tree, null, {
            mutationName: 'tree',
            isReLoad: isReLoad
        });
    },
    // 新增
    async add(context: any, params: any) {
        return add(params);
    },
    // 修改
    async edit(context: any, params: any) {
        return edit(params);
    },
    // 删除
    async del(context: any, params: any) {
        return del(params);
    },
    // 统计
    async count() {
        return count()
    }
}
