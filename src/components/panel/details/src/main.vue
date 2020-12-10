<template>
    <div
        class="list bwrap"
        ref="list"
    >
        <div
            v-for="(item, index) in columnList"
            :key="index"
            class="list-item bh"
        >
            <div
                class="item-title"
                :style="{ width:titleWidth }"
            >
                {{item.title}}：
            </div>
            <div
                class="item-content"
                :style="{ width:contentWidth }"
            >
                <div v-if="!item.isFile">
                    {{item.value}}
                </div>
                <div
                    v-else-if="item.value"
                    @click="onShowFile(item.value)"
                    class="pointer c-hint"
                >
                    查看
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch } from "vue-property-decorator";
import {
    forEach,
    isEmpty,
    isFunction,
    isPlainObject,
    max,
    isString,
    get,
    forIn,
    eq,
    filter
} from "lodash";
import { mixinFile } from "@/mixin/File";
/**
 *
 * 展示组件
 *
 */
@Component({
    name: "ZbPanelDetails",
    mixins: [mixinFile]
})
export default class ZbPanelDetails extends Vue {
    // 是否自动排列
    @Prop({
        type: Boolean,
        default: true
    })
    isAutoPermutations!: boolean;

    // 字段配置
    @Prop({
        default: function () {
            return [];
        }
    })
    column!: any;

    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;
    // 实际展示配置
    get columnList() {
        const me = this as any,
            data = me.data,
            column = me.column;
        const list = filter(column, (item) => {
            return this.checkCondition(item, data);
        });
        // 遍历处理数据
        list.forEach((item: any) => {
            item.title = me.getFieldTitle(item.title, item.titleFormat);
            item.value = me.getFieldValue(data, item.field, item.format);
        });
        return list;
    }
    @Watch("columnList")
    updateColumnList(list: any) {
        const me = this as any;
        if (me.isAutoPermutations) {
            // 等待视图绘制完成
            const titleList: any = [],
                contentList: any = [];
            // 遍历元素获取标题和内容
            list.forEach((item: any) => {
                titleList.push(item.title.length);
                // 附件不计算
                if (!item.isFile) {
                    contentList.push((item.value || "").length);
                }
            });
            // 获取标题最长元素
            const titleItem: any = max(titleList);
            if (titleItem) {
                // 统一设置标题宽度
                // 加1是为了避免宽度不够
                me.titleWidth = titleItem + 1 + "em";
            }
            // 获取内容最长元素
            const contentItem: any = max(contentList);
            if (contentItem) {
                // 统一设置内容宽度
                me.contentWidth = contentItem + 1 + "em";
            }
        }
    }
    // 标题宽度
    titleWidth: string = "auto";
    // 内容宽度
    contentWidth: string = "auto";

    /**
     * 根据字段名称从数据源中取值
     *
     * @param {any} data 数据源
     * @param {string} field 字段名称
     * @param {Function} format 格式化方法
     * @memberof mixinDialogForm
     */
    getFieldValue(data: any, field: string, format: Function) {
        const value = get(data, field);
        return format ? format(value, data) : value;
    }

    /**
     * 根据数据动态确定字段标题
     *
     * @param {string} title 标题
     * @param {Function} format 格式化方法
     * @memberof mixinDialogForm
     */
    getFieldTitle(title: string, format: any) {
        return format ? format(this.data, title) : title;
    }

    // 根据按钮条件判断当前数据是否满足需求
    checkCondition({ condition }: any, data: any) {
        // 默认满足
        let is = true;
        if (!isEmpty(condition)) {
            // 遍历条件集合
            forEach(condition, (item) => {
                if (isString(item)) {
                    // 如果是字符串，直接根据对应字段的值判断
                    is = get(data, item);
                } else if (isFunction(item)) {
                    is = item(data);
                } else if (isPlainObject(item)) {
                    // 如果是{key:value}类型
                    // 循环遍历对比处理（强校验）
                    forIn(item, (value: any, key: any) => {
                        is = eq(get(data, key), value);
                        // 失败则跳出循环
                        if (!is) {
                            return false;
                        }
                    });
                }
                // 失败则跳出循环
                if (!is) {
                    return false;
                }
            });
        }
        // 返回校验结果
        return is;
    }

    // 查看附件点击事件
    onShowFile(data: any, field: any) {
        const me = this as any,
            value = get(data, field);
        if (value) {
            me.onFileClick(value);
        }
    }

    getValue(data: any, field: any) {
        return get(data, field);
    }
}
</script>
<style scoped lang='scss'>
.list {
    .list-item {
        margin-right: 20px;
    }
}
</style>

