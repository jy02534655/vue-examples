<template>
    <!--
        class="h_100" 高度100%
        :fieldConfig="chart.fieldConfig" 字段映射配置
        :data="chart.data" 数据源
         -->
    <antvChart
        class="h_100"
        :fieldConfig="chart.fieldConfig"
        :data="chart.data"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/line/Easy.vue";
@Component({ name: "antvLineEasy", components: { antvChart } })
export default class antvLineEasy extends Vue {
    chart: any = {
        // 字段映射配置
        fieldConfig: {
            label: "genre",
            value: "sold"
        },
        // 数据
        data: [
            { genre: "Sports", sold: 275 },
            { genre: "Strategy", sold: 115 },
            { genre: "Action", sold: 120 },
            { genre: "Shooter", sold: 350 },
            { genre: "Other", sold: 150 }
        ]
    };
}
</script>
