import { Component, Vue } from 'vue-property-decorator';
import { set, get, find } from 'lodash'
import util from '@/utils/index'
import { Action, Getter } from "vuex-class";
@Component({
})
export class mixinNext extends Vue {
    @Action("sharing/regionTree") regionTree: any;
    @Getter("sharing/provinceData") provinceData: any;
    @Action("sharing/getChildrenByParent") getChildrenByParent: any;
    addProps: any = {
        value: "name",
        label: "name",
        lazy: true,
        lazyLoad: this.lazyLoad
    };
    lazyLoad(node: any, resolve: any) {
        const { level, data } = node;
        console.log(level, data);
        // 如果是
        if (level === 0 || level === 1 || data.hasChild) {
            resolve();
        } else {
            this.getChildrenByParent(data.layer).then((res: any) => {
                console.log(res);
                const { data } = res;
                const nodes = (data as any).map((item: any) => {
                    return {
                        ...item,
                        leaf: level >= 2
                    };
                });
                // 通过调用resolve将子节点数据返回，通知组件数据加载完成
                resolve(nodes);
            });
        }
    }

    /**
     * 级联查询下一级数据
     *
     * @param {Function} fun 查询方法
     * @param {*} params 查询参数
     * @param {string} nextDataName 下一级选项数据源名称
     * @param {string} nextFormName 下一级选项组件绑定值名称
     * @param {*} [{
     *         queryName 用于查询原有值是否在下一级选项中
     *     }={}]
     * @memberof mixinNext
     */
    updateNext(fun: Function, params: any, nextDataName: string, nextFormName: string, {
        queryName
    }: any = {}) {
        const me = this as any,
            // 获取下一级选项所选值
            value = get(me, nextFormName);
        // 清空下一级选项值
        set(me, nextFormName, '');
        // 情况下一级选项数据源
        set(me, nextDataName, []);
        // 如果参数存在才会请求下一级
        if (!util.isEmpty(params)) {
            fun(params).then(({ data }: any) => {
                // 设置下一级选项数据源
                set(me, nextDataName, data);
                // 如果下一级选项有值并且queryName存在
                if (value && queryName) {
                    const queryData = {};
                    // 设置查询调教
                    set(queryData, queryName, value);
                    // 根据查询调教查询值是否在下一级选项数据源中
                    const item = find(data, queryData);
                    if (item) {
                        // 如果在，重新设置值
                        set(me, nextFormName, value);
                    }
                }
            })
        }
    }
}