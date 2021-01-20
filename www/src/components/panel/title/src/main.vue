<template>
    <component
        :is="xtype"
        :title="title"
        v-bind="$attrs"
    >
        <div
            class="title-el bh"
            v-if="isTitle&&!isCollapse"
        >
            <div class="b1">{{title}}</div>
            <div v-if="stateField">{{getFieldValue(data,stateField,stateFormat)}}</div>
            <slot name="title"></slot>
        </div>
        <slot></slot>
    </component>
</template>
<script lang="ts">
import { Component, Vue, Prop } from "vue-property-decorator";
import { get } from "lodash";
/**
 *
 * 带标题的展示容器
 *
 */
@Component({
    name: "ZbPanelTitle"
})
export default class ZbPanelTitle extends Vue {
    // 是否显示标题
    @Prop({
        type: Boolean,
        default: true
    })
    isTitle!: boolean;

    // 是否支持折叠
    @Prop({
        type: Boolean,
        default: false
    })
    isCollapse!: boolean;

    // 标题
    @Prop({
        type: String,
        default: ""
    })
    title!: string;

    // 状态显示字段
    @Prop({
        type: String,
        default: ""
    })
    stateField!: String;

    // 标题状态文字
    @Prop({
        type: String,
        default: ""
    })
    stateText!: string;

    // 格式化状态字段
    @Prop() stateFormat!: Function;

    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;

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

    get xtype() {
        return this.isCollapse ? "el-collapse-item" : "div";
    }
}
</script>


