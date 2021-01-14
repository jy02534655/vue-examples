<template>
    <!--
        class="h_100" 高度100%
        :draw="chart.draw" 绘制配置
        :fieldConfig="chart.fieldConfig" 字段映射配置
        :data="chart.data" 数据源
         @elementclick="onElementclick" 点击数据块事件
         -->
    <antvChart
        class="h_100"
        :draw="chart.draw"
        :fieldConfig="chart.fieldConfig"
        :data="chart.data"
        @elementclick="onElementclick"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/pie/Base.vue";
@Component({ name: "antvPieBase", components: { antvChart } })
export default class antvPieBase extends Vue {
    chart: any = {
        // 绘制配置
        draw: {
            // 数据标签
            label: [
                // 通过fieldConfig把数据映射到了value上
                // 所以这里配置value即可
                "value",
                {
                    // 样式
                    style: {
                        // 填充色
                        fill: "red"
                    },
                    // 内容
                    content: (data: any) => {
                        return `${data.label}: ${data.value}`;
                    }
                }
            ]
        },
        // 字段映射配置
        fieldConfig: {
            label: "item",
            value: "count"
        },
        data: [
            { item: "组件-Openlayer", count: 7 },
            { item: "组件-阿里图表", count: 11 },
            { item: "组件-其他", count: 1 },
            { item: "文档-Openlayer", count: 10 },
            { item: "文档-增删查改", count: 4 },
            { item: "文档-流程图", count: 4 },
            { item: "文档-其他", count: 12 },
            { item: "开发", count: 19 },
            { item: "维护", count: 41 }
        ]
    };

    onElementclick(data: any, ev) {
        console.log(data, ev);
    }
    // created() {
    //     const data = [
    //         { item: "Openlayer", type: "组件", count: 7 },
    //         { item: "阿里图表", type: "组件", count: 11 },
    //         { item: "其他", type: "组件", count: 1 },
    //         { item: "Openlayer", type: "文档", count: 10 },
    //         { item: "增删查改", type: "文档", count: 4 },
    //         { item: "流程图", type: "文档", count: 4 },
    //         { item: "其他", type: "文档", count: 12 },
    //         { item: "开发", type: "开发维护", count: 19 },
    //         { item: "维护", type: "开发维护", count: 41 }
    //     ];
    // }
}
</script>
