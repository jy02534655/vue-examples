<template>
    <zb-panel-title v-bind="$attrs" :data="data">
        <zb-panel-details v-bind="$attrs" :data="data"></zb-panel-details>
        <slot></slot>
    </zb-panel-title>
</template>
<script lang="ts">
import { Component, Vue, Prop } from "vue-property-decorator";
/**
 *
 * 带标题的展示组件
 *
 */
@Component({
    name: "ZbPanel"
})
export default class ZbPanel extends Vue {
    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;
}
</script>


