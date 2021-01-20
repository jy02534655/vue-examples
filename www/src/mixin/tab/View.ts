import { Component, Vue, Watch } from 'vue-property-decorator';
/**
 * 这是一个菜单页mixin类
 *
 * 通常用于菜单页跳转到非菜单页
 * @Function activated 页面激活时调用
 * @export
 * @class mixinTabView
 * @extends {Vue}
 */
@Component
export class mixinTabView extends Vue {
    /**
     * 页面激活时调用，根据isUp参数判断是否调用对应方法
     *
     * @memberof mixinTabView
     */
    activated() {
        const me = this as any, isUp: any = this.$route.params.isUp;
        // 是否更新数据 0 否 1 新增 2 修改
        if (isUp) {
            me.loadView && me.loadView({
                isAdd: isUp == 1
            });
        }
    }

    @Watch("isUp")
    updateIsUp() {
        // 如果发生改变，重载数据
        // 数据代理有做处理，不用担心会发起多个请求
        const me = this as any;
        me.tableList.reLoad();
    }
}
