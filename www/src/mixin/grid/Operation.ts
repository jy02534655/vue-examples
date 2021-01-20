import { Component, Vue } from 'vue-property-decorator';
import { get, isEmpty } from 'lodash'

/**
 * 这是一个列表公用业务逻辑处理的mixin类
 *
 * @Function delList 删除数据
 * @Function changeStatus 改变数据状态
 * @Function onEditClick 点击按钮时调用
 * @Function onDelClick 点击删除按钮时调用
 * @Function onInfoClick 点击详情按钮时
 *
 * @export
 * @class mixinGridOperation
 * @extends {Vue}
 */
@Component({
})
export class mixinGridOperation extends Vue {
    // 数据主键字段名称，用于修改删除
    idParam: string = 'id';
    // 删除提示
    tip: string = "该条信息";

    /**
     * 点击编辑类按钮时
     *
     * @param {*} { row }
     * @param {string} { dialogName }
     * @memberof mixinGridOperation
     */
    onEditClick({ row }: any, dialogName?: string) {
        const me = this as any;
        me.showWin(true, row, dialogName);
    }

    /**
     *点击删除按钮时
     *
     * @param {*} { row }
     * @memberof mixinGridOperation
     */
    onDelClick({ row }: any) {
        const me = this as any;
        me.delList(get(row, me.idParam), me.tip);
    }

    /**
     * 点击详情按钮时
     *
     * @param {*} { row }
     * @param {string} [dialogName]
     * @memberof mixinGridOperation
     */
    onInfoClick({ row }: any, dialogName?: string) {
        const me = this as any;
        me.showInfo(get(row, me.idParam), dialogName);
    }

    /**
     * 删除数据
     * 需配置delItem方法
     *
     * @param {*} id 参数
     * @param {string} [tip='该条信息']
     * @memberof mixinGridOperation
     */
    delList(id: any, tip: string = '该条信息') {
        const me = this as any;
        me.$confirm(`您将删除${tip}，是否继续？`, "提示", {
            confirmButtonClass: "btn-blue"
        }).then(() => {
            // delItem 是固定的删除方法，在视图中需要固定配置
            // 例如  @Action("departDel") delItem: any;
            me.delItem(id).then(() => {
                me.loadView({ isDel: true });
            });
        }).catch(() => {
            me.delFailure && me.delFailure();
        });
    }

    // /**
    //  * 改变数据状态
    //  * 需配置status方法
    //  *
    //  * @param {*} id
    //  * @param {string} tip
    //  * @memberof mixinGridOperation
    //  */
    // changeStatus(id: any, tip: string) {
    //     const me = this as any;
    //     me.$confirm(`您将${tip}，是否继续？`, "提示", {
    //         confirmButtonClass: "btn-blue"
    //     }).then(() => {
    //         // status 是固定的删除方法，在视图中需要固定配置
    //         // 例如  @Action("departStatus") status: any;
    //         me.status(id).then(() => {
    //             me.loadView();
    //         });
    //     }).catch(() => {
    //         me.changeFailure && me.changeFailure();
    //     });
    // }

    // 点击导入按钮
    onImportClick() {
        const me = this as any;
        me.setDialogHidden(false);
    }

    // 当前是否勾选列表
    isSelect: boolean = false;
    selectList: Array<any> = [];
    changeBtns: Array<any> = [];
    // 列表勾选状态发生改变时
    onCheckBoxChange({ records }: any) {
        const me = this as any,
            // 判断是否选中
            isSelect = !isEmpty(records),
            // 获取需要根据是否勾选来动态启用禁用查询头按钮组标识
            btns = me.changeBtns,
            // 查询头
            header = me.$refs.searchHeader;
        // 当前列表是否勾选状态
        me.isSelect = isSelect;
        // 当前选中数据集
        me.selectList = records;
        if (isSelect) {
            // 取消禁用按钮
            header.clearBtnDisabled(btns)
        } else {
            // 禁用按钮
            header.setBtnDisabled(btns)
        }
    }

    tableCount:number = 0;
    onLocalDelClick({ row }: any) {
        const me = this as any;
        me.$confirm("确定要删除吗?", "提示", {
            confirmButtonClass: "btn-blue",
            type: "warning"
        }).then(() => {
            const xTable = me.$refs.xTable;
            xTable.remove(row);
            me.tableCount = xTable.getTableData().tableData.length;
        });
    }
}
