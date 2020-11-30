<template>
    <el-dialog
        :width="width"
        :title="title"
        :visible.sync="isShow"
        :close-on-click-modal="false"
        :fullscreen="isFullscreen"
        @close="onDialogClose"
    >
        <div>
            <!-- 导入 -->
            <el-button
                class="btn btn-blue"
                @click="onImportClick"
            >选择文件</el-button>
            <input
                class="display"
                ref="filElem"
                @change="getFile"
                type="file"
                accept=".xlsx, .xls"
            />
            <!-- 下载模版按钮 -->
            <el-button
                class="btn btn-blue"
                @click="onStencilClick"
            >下载模版</el-button>
            <!-- 导出按钮 -->
            <el-button
                class="btn btn-blue"
                @click="onExportClick"
                v-show="isFullscreen&&errorCount"
            >导出错误数据</el-button>
        </div>
        <!-- 导出，利用vxe-grid快速导出 -->
        <div
            class="display"
            v-show="isFullscreen"
        >
            <vxe-grid
                ref="exportTable"
                :data="exportData"
                :columns="exportColumn"
                :export="tableExport"
            ></vxe-grid>
        </div>
        <!-- 导如结果 -->
        <div
            class="b1 grid-container"
            v-show="isFullscreen"
        >
            <vxe-grid
                ref="xTable"
                v-bind="gridConfig"
                :data="tableList.data"
                :columns="tableColumn"
                :rowClassName="tableList.formatRowClass"
                @sort-change="onSortChange"
            ></vxe-grid>
        </div>
        <!-- 分页组件 -->
        <div
            class="pagination-el bh bend"
            v-show="isFullscreen"
        >
            <el-pagination
                @size-change="onSizeChange"
                @current-change="onCurrentChange"
                :current-page="tableList.pagination.curr"
                :page-sizes="gridConfig.pageSizes"
                :page-size="tableList.pagination.limit"
                :total="tableList.pagination.total"
                layout="total, sizes, prev, pager, next, jumper"
            ></el-pagination>
        </div>
        <div slot="footer">
            <el-button @click="onDialogClose">取 消</el-button>
            <el-button
                v-if="correctCount && !submitEnd"
                class="btn-confirm"
                @click="onUploadExcel"
            >提 交</el-button>
        </div>
    </el-dialog>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch, Emit } from "vue-property-decorator";
import { mixinViewDialog } from "@/mixin/view/Dialog";
import { mixinGridStore } from "@/mixin/grid/Store";
import message from "@/utils/Message";
import XLSX from "xlsx";
import util from "@/utils/index";
import { validate } from "vee-validate";
import {
    assign,
    sortBy,
    map,
    isEmpty,
    isString,
    isFunction,
    flatten,
    omit,
    concat,
    filter,
    findIndex,
    slice,
    last,
    get,
    set
} from "lodash";
@Component({
    name: "ZbWindowImport",
    mixins: [mixinViewDialog, mixinGridStore]
})
export default class ZbWindowImport extends Vue {
    // 触发submitSuccess事件
    @Emit("submitSuccess") submitSuccess() {}
    // 是否批量提交
    @Prop({
        default: false
    })
    isBatch!: boolean;
    // 批量提交成功是否自动关闭
    @Prop({
        default: true
    })
    isBatchClose!: boolean;
    // 批量导入字段名称
    @Prop() batchName!: string;
    // 转换数据的方法
    @Prop() transformFun!: Function;
    // 下载模版方法
    @Prop() stencilFun!: Function;
    // 提交数据方法
    @Prop() upFun!: Function;
    // 导出表格名称
    @Prop() exportName!: string;
    // 弹窗标题
    @Prop() title!: string;
    // 导入列配置 Array<any>
    // field 字段名称
    // title 标题
    // sort 默认为1，用于确定表格字段顺序
    // rules 校验规则Array<any> 支持string(vee-validate校验规则)和Function(直接返回错误提示即可)
    @Prop({
        default: function () {
            return [];
        }
    })
    column: any;
    // 监听导入列配置
    @Watch("column", { immediate: true })
    // 根据导入列配置生成相关配置
    updateColumn(v: any) {
        if (!isEmpty(v)) {
            const me = this,
                // 校验规则
                rowRules: any = [],
                // 导出列配置
                exportColumn: any = [];
            // 导入列配置加入序号列
            let tableColumn: any = [{ width: 70, type: "seq", title: "序号" }];
            // 根据配置获取读取表格校验配置
            me.checkData = v[0];
            // 遍历读取配置
            v.forEach((item: any) => {
                // 设置默认排序值
                if (util.isEmpty(item.sort)) {
                    item.sort = 1;
                }
                // 默认所有字段支持排序
                if (util.isEmpty(item.sortable)) {
                    item.sortable = true;
                }
                const { field, title, rules, transform } = item;
                // 读取校验配置
                if (!isEmpty(rules)) {
                    rowRules.push({
                        field,
                        title,
                        rules,
                        transform
                    });
                }
                // 读取导出列配置，排除配置中与列表无关配置
                exportColumn.push(omit(item, ["sort", "rules"]));
            });
            // 根据sort进行排序
            v = sortBy(v, "sort");
            // 设置读取表格配置
            me.headerColumns = map(v, "field");
            // 设置数据校验规则
            me.rowRules = rowRules;
            // 设置导出列配置
            me.exportColumn = exportColumn;
            // 将导出列配置追加到显示列配置
            tableColumn = concat(tableColumn, exportColumn);
            // 显示列配置加入表格行号
            tableColumn.push({
                fixed: "right",
                width: 70,
                field: me.noName,
                title: "行号",
                sortable: true
            });
            const errorColumn = {
                fixed: "right",
                field: me.codeName,
                title: "提示",
                minWidth: 300,
                sortable: true,
                formatter: function ({ row }: any) {
                    return row[me.errorName];
                }
            };
            // 显示列配置加入提示列
            tableColumn.push(errorColumn);
            // 导出配置加入提示列
            exportColumn.push(errorColumn);
            // 设置显示列配置
            me.tableColumn = tableColumn;
        }
    }
    // 最大读取数据条数
    @Prop({
        default: 999
    })
    maxCount!: number;
    // 额外附加数据,例：{a:1}
    @Prop({
        default: function () {
            return {};
        }
    })
    supplyData: any;
    // 校验状态字段名称
    //  ['本地校验成功','提交成功','提交失败','本地校验失败']
    @Prop({
        default: "_stateCode"
    })
    codeName!: string;
    // 错误提示字段名称
    @Prop({
        default: "_errorMessage"
    })
    errorName!: string;
    // 表格行号字段名称
    @Prop({
        default: "_indexNo"
    })
    noName!: string;
    // 提交完成后消息字段名称
    @Prop({
        default: "msg"
    })
    resultMessageCode!: string;
    // 读取表格配置
    headerColumns: any;
    // 数据校验规则
    rowRules: any;
    // 显示列配置
    tableColumn: any;
    // 读取表格校验配置 {field: "applyTime",title: "申请时间"}
    // 表格一般都会有标题列，通过这个可以读取到标题列位置，从而决定有效数据起始位置
    checkData: any;
    // 是否全屏显示,导入数据后全屏
    isFullscreen: boolean = false;
    // 数据提交完成
    submitEnd: boolean = false;
    // 弹窗宽度
    get width() {
        return this.isFullscreen ? "100%" : "300px";
    }
    // 表格配置
    tableList: any = {
        // 代理配置
        // 使用promise.memory可以进行本地分页
        proxy: {
            pageSize: 20,
            type: "promise.memory"
        },
        formatRowClass: ({ row }: any) => {
            // 不同校验状态设值不同样式
            // ['本地校验成功','提交成功','提交失败','本地校验失败']
            return ["", "green-line", "warning-line", "hint-line"][
                row[this.codeName]
            ];
        }
    };
    // 待提交数据总数
    correctCount: Number = 0;
    // 错误数据总数
    errorCount: Number = 0;
    // 点击导入按钮选择文件
    onImportClick() {
        const refFile = this.$refs.filElem as HTMLFormElement;
        refFile && refFile.dispatchEvent(new MouseEvent("click"));
    }
    // 读取选择文件获取数据
    getFile({ target }: any) {
        // 获取上传的文件对象
        const me = this as any;
        // 读取数据
        me.readExcel(
            target.files[0],
            me.headerColumns,
            me.checkData,
            me.maxCount
        ).then(async ({ data, startIndex, length }: any) => {
            // 校验数据格式
            await me.validExcel(
                data,
                me.rowRules,
                me.supplyData,
                startIndex,
                length
            );
            // 显示数据并排序
            me.tableList.setDataAndSort(data, {
                field: me.codeName,
                order: "desc"
            });
            // 设值导出数据，这里只导出校验错误数据
            me.exportData = filter(data, (item) => {
                return item[me.codeName] > 1;
            });
            // 全屏显示弹窗
            me.isFullscreen = true;
            me.submitEnd = false;
            // 解决change事件只触发一次
            me.$refs.filElem["value"] = "";
        });
    }

    /**
     * 读取Excel文件,成功后返回数据
     *
     * @param {obj} files 选中文件
     * @param {any} header 数据字段名称['name1','name2']与表格表头顺序一致
     * @param {any} checkData 校验配置  {field: "applyTime",title: "申请时间"}
     * 表格一般都会有标题列，通过这个可以获取到标题列位置，从而决定有效数据起始位置
     * @param {int} maxCount 允许导入数据最大数量
     */
    readExcel(file: any, header: any, checkData: any, maxCount: number = 999) {
        return new Promise((resolve) => {
            // 获取当前视图
            const rABS =
                    typeof FileReader !== "undefined" &&
                    (FileReader.prototype || {}).readAsBinaryString,
                // 通过FileReader对象读取文件
                reader = new FileReader();
            // 遮罩提示
            message.loading("正在读取文件，请等待...");
            reader.onload = ({ target }: any) => {
                // 标识状态
                let isSuccess = false,
                    mes;
                try {
                    // 以二进制流或数组方式读取得到整份excel表格对象
                    const wb = XLSX.read(target.result, {
                        type: rABS ? "binary" : "array",
                        cellStyles: true
                    });
                    // wb.SheetNames[0]是获取Sheets中第一个Sheet的名字
                    // wb.Sheets[Sheet名]获取第一个Sheet的数据
                    let data = XLSX.utils.sheet_to_json(
                        wb.Sheets[wb.SheetNames[0]],
                        {
                            range: 0,
                            raw: false,
                            blankrows: false,
                            header
                        }
                    );
                    // 根据校验配置获取到标题列位置
                    let startIndex = findIndex(data, (item: any) => {
                            return (
                                item[checkData.field].indexOf(checkData.title) >
                                -1
                            );
                        }),
                        // 获取数据总数
                        length: number = data.length;
                    // 获取最后一条数据
                    const item = last(data);
                    // 最后一条数据可能是空数据，处理掉
                    if (util.isEmpty(item)) {
                        // 如果为空数据总数减一
                        length--;
                    }
                    // 根据startIndex读取有效数据
                    startIndex = startIndex + 1;
                    data = slice(data, startIndex, length);
                    // 重新计算数据总数
                    length = data.length;
                    if (length <= 0) {
                        mes = "至少导入一条数据";
                    } else if (length > maxCount) {
                        mes = "最多只能导入" + maxCount + "条数据";
                    } else {
                        isSuccess = true;
                        // 返回数据
                        resolve({ data, startIndex, length });
                    }
                } catch (e) {
                    console.log(e);
                    mes = "导入模版错误，请下载模板进行填写";
                } finally {
                    // 关闭遮罩
                    message.clear();
                }
                if (!isSuccess) {
                    message.error(mes);
                }
            };
            // 读取文件
            // 通过rABS判断读取文件方式
            if (rABS) {
                // 以二进制方式打开文件
                reader.readAsBinaryString(file);
            } else {
                reader.readAsArrayBuffer(file);
            }
        });
    }
    /**
     *
     *
     * 校验并将数据填充到指定store中
     *
     * @param {any} data 数据源
     * @param {any} rules 校验规则
     * @param {obj} supplyData 追加数据
     * @param {int} startIndex 从第几行读取数据
     * @param {int} length 数据总数
     * @returns 校验信息
     */
    async validExcel(
        data: any,
        rules: any,
        supplyData: any,
        startIndex: number,
        length: number
    ) {
        const me = this as any;
        // 统计错误数据总数
        let errorCount = 0;
        // 显示遮罩
        message.loading("正在校验数据，请等待...");
        // 循环遍历数据
        for (let i = 0; i < length; i++) {
            const item = data[i];
            // 设值表格行号
            item[me.noName] = i + startIndex + 1;
            // 追加数据
            assign(item, supplyData);
            // 校验数据
            await me.validData(item, rules);
            // 统计错误数据
            if (item[me.codeName] == 3) {
                errorCount++;
            }
        }
        // 关闭遮罩
        message.clear();
        // 保存待提交数据总数
        me.correctCount = length - errorCount;
        me.errorCount = errorCount;
    }

    /**
     * 校验单条数据
     *
     * @param {obj} data 数据
     * @param {obj} rules 校验规则
     */
    async validData(data: any, rules: any) {
        const me = this as any,
            length = rules.length;
        let message = [],
            stateCode = 0;
        // 遍历校验规则，循环校验数据每个字段并保存错误信息
        for (let i = 0; i < length; i++) {
            const item = await me.validFile(data, rules[i]);
            message.push(item);
        }
        // 将错误提示信息拍平
        message = flatten(message);
        // 根据是否有错误提示信息判断校验是否通过
        if (!isEmpty(message)) {
            // 3为本地校验错误
            stateCode = 3;
            // 设值错误信息
            data[me.errorName] = message.toString();
        } else {
            me.transformFun && me.transformFun(data);
        }
        // 设值校验状态码
        data[me.codeName] = stateCode;
    }
    /**
     * 校验校验单条数据单个字段
     *
     * @param {obj} data 数据
     * @param {rules 校验规则['string',function], field 校验字段, title 提示名称}
     */
    async validFile(data: any, { rules, field, title, transform }: any) {
        const length = rules.length,
            errorMessage = [];
        let value = data[field];
        // 过滤掉前后空格避免校验错误
        if (!util.isEmpty(value)) {
            value = value.trim();
            data[field] = value;
        }
        // 循环遍历校验规则进行校验
        for (let i = 0; i < length; i++) {
            const item = rules[i];
            if (isString(item)) {
                // 如果是字符串，直接根据对应字段的值判断
                const result = await validate(value, item, {
                    name: title,
                    values: data
                });
                if (!result.valid) {
                    // 没有通过校验则保存错误信息
                    errorMessage.push(result.errors);
                }
            } else if (isFunction(item)) {
                // 如果是方法，有返回提示信息就是没有通过校验
                const mes = item(value, data);
                if (mes) {
                    // 没有通过校验则保存错误信息
                    errorMessage.push(mes);
                }
            }
        }
        // 如果字段通过校验
        if (value && isEmpty(errorMessage) && isFunction(transform)) {
            data[field] = transform(value, data);
        }
        // 将错误提示信息拍平
        return flatten(errorMessage);
    }

    // 关闭弹窗时处理
    closeBefore() {
        const me = this as any;
        // 弹窗取消全屏
        me.isFullscreen = false;
        // 重置计数器
        me.correctCount = 0;
        me.errorCount = 0;
        // 提交成功需要触发对应事件
        if (me.isSuccess) {
            me.submitSuccess(me.$vnode.data.ref, { isSuccess: true });
            me.isSuccess = false;
        }
    }

    // 导出字段配置
    exportColumn: any;
    // 导出数据
    exportData: any = [];
    // 导出配置
    tableExport: any = {
        // 默认选中类型
        type: "xlsx",
        // 自定义类型
        types: ["xlsx", "csv", "html", "xml", "txt"]
    };
    // 点击导出按钮时
    onExportClick() {
        const me = this as any;
        me.$refs.exportTable.exportData({
            filename: me.exportName,
            sheetName: "Sheet1",
            type: "xlsx"
        });
    }

    // 批量提交数据
    onUploadExcel() {
        const me = this as any,
            errorCount = me.errorCount;
        let message = "是否提交？";
        if (errorCount > 0) {
            // 批量提交必须所有校验都通过
            if (me.isBatch) {
                me.$message({
                    message: "存在错误信息，请修改！",
                    type: "error"
                });
                return;
            }
            // 根据本地校验结果显示不同提升
            message =
                '部分数据存在<font class="c-warning">格式错误</font>，是否<font class="c-warning">继续提交</font>？';
        }
        me.$confirm(message, "提示", {
            dangerouslyUseHTMLString: true,
            confirmButtonClass: "btn-blue"
        })
            .then(() => {
                // 批量提交必须所有校验都通过
                if (me.isBatch) {
                    me.uploadBatchData();
                } else {
                    me.uploadData();
                }
            })
            .catch(() => {});
    }
    // 一次性提交所有数据
    async uploadBatchData() {
        const me = this as any,
            // 待提交数据(包括本地校验失败数据)
            params = {},
            // 提交方法
            upFun = me.upFun;
        set(params, me.batchName, me.tableList.memoryData);
        assign(params, me.supplyData);
        await upFun(params).then(() => {
            me.isSuccess = true;
            // 标识提交数据结束
            me.submitEnd = true;
            if (me.isBatchClose) {
                me.onDialogClose();
            }
        });
    }

    async uploadData() {
        const me = this as any,
            // 待提交数据(包括本地校验失败数据)
            data = me.tableList.memoryData,
            // 待提交数据总数
            correctCount = me.correctCount,
            // 数据总数
            length = data.length,
            // 校验状态字段名称
            codeName = me.codeName,
            // 错误提示字段名称
            errorName = me.errorName,
            // 提交方法
            upFun = me.upFun,
            // 提交完成后消息字段名称
            resultMessageCode = me.resultMessageCode;
        let upCount = 0,
            errorCount = 0,
            successCount = 0;
        // 循环遍历数据
        // ['本地校验成功','提交成功','提交失败','本地校验失败']
        for (let i = 0; i < length; i++) {
            const item: any = data[i];
            // 本地校验失败的数据不提交
            if (item[codeName] == 0) {
                upCount++;
                const mes = `共计${correctCount}条数据，正在提交第${upCount}条数据，请等待...`;
                await upFun({ data: item, mes })
                    .then(() => {
                        successCount++;
                        // 导入成功
                        item[codeName] = 1;
                    })
                    .catch((res: any) => {
                        // 导入失败
                        item[codeName] = 2;
                        errorCount++;
                        item[errorName] = get(res, resultMessageCode);
                    });
            }
        }
        // 设值导出数据，这里只导出错误数据
        me.exportData = filter(data, (item) => {
            return item[me.codeName] > 1;
        });
        // 标识提交数据结束
        me.submitEnd = true;
        if (successCount > 0) {
            me.isSuccess = true;
        }
        me.errorCount = errorCount;
        me.$alert(
            `提交完成，成功${successCount}条，失败<font class="c-warning">${errorCount}</font>条`,
            "提示",
            {
                showClose: false,
                dangerouslyUseHTMLString: true,
                confirmButtonClass: "btn-blue"
            }
        );
    }

    onStencilClick() {
        this.stencilFun().then(({ data }: any) => {
            // 不能用window.open，苹果浏览器禁止异步请求后打开超链接
            window.location.href = `${process.env.VUE_APP_SHOWURL}${data}`;
        });
    }
}
</script>
<style scoped lang='scss'>
.display {
    display: none;
}
</style>
