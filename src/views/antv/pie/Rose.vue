<template>
    <!--
        class="h_100" 高度100%
        :draw="chart.draw" 绘制配置
        :fieldConfig="chart.fieldConfig" 字段映射配置
        :data="chart.data" 数据源
         -->
    <antvChart
        class="h_100"
        :draw="chart.draw"
        :fieldConfig="chart.fieldConfig"
        :data="chart.data"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/pie/Rose.vue";
@Component({ name: "antvPieRose", components: { antvChart } })
export default class antvPieRose extends Vue {
    chart: any = {
        displayField: "item",
        valueField: "percent",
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
                        return `${data.label}: ${data.percent * 100}%`;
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
            { item: "事例一", count: 40, percent: 0.4 },
            { item: "事例二", count: 21, percent: 0.21 },
            { item: "事例三", count: 17, percent: 0.17 },
            { item: "事例四", count: 13, percent: 0.13 },
            { item: "事例五", count: 9, percent: 0.09 }
        ]
    };
}
</script>
