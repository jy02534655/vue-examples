<template>
    <div class="h_100">
        <antvChart
            class="h_100"
            :data="chart.data"
            :draw="chart.draw"
            :render="chart.render"
            :displayField="chart.displayField"
            :valueField="chart.valueField"
        >
        </antvChart>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/pie/Base.vue";
@Component({ name: "antvPieBase", components: { antvChart } })
export default class antvPieBase extends Vue {
    chart: any = {
        displayField: "item",
        valueField: "percent",
        draw: {
            label: [
                "percent",
                {
                    style: {
                        fill: "red"
                    },
                    content: (data: any) => {
                        return `${data.item}: ${data.percent * 100}%`;
                    }
                }
            ]
        },
        render: {
            // legend: false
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
