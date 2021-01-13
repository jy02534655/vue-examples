<template>
    <div class="h_100">
        <antvChart
            class="h_100"
            :data="chart.data"
            :draw="chart.draw"
            :render="chart.render"
            :displayField="chart.displayField"
            :valueField="chart.valueField"
            @elementclick="onElementclick"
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
        valueField: "count",
        draw: {
            label: [
                "count",
                {
                    style: {
                        fill: "red"
                    },
                    content: (data: any) => {
                        return `${data.item}: ${data.count}`;
                    }
                }
            ]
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
