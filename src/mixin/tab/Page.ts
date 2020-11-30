import { Component, Vue } from 'vue-property-decorator';
import { Action } from "vuex-class";
/**
 * 这是一个目标选项卡mixin类
 *
 * mixinTabPage
 *
 * 通常用于选项卡页面的一些处理
 * 需通过go方法进入视图才能生效
 *
 * @export
 * @class mixinTabForm
 * @extends {Vue}
 */
@Component({})
export class mixinTabPage extends Vue {
    // 关闭当前页面
    @Action("page/close") pageClose: any;

    /**
     * 关闭选项卡并返回来源菜单
     *
     * @memberof mixinTabNav
     */
    goBack() {
        this.closeTab();
    }

    /**
     * 关闭选项卡并返回来源菜单,可设置isUp
     *
     * @param {number} [isUp=0] 来源菜单页是否更新数据 0 否 1 新增 2 修改
     * @memberof mixinTabNav
     */
    closeTab(isUp: number = 0) {
        const me = this as any;
        me.pageClose({
            tagName: me.$route.fullPath,
            basePath: me.baseUrl,
            isUp: isUp
        })
    }
}