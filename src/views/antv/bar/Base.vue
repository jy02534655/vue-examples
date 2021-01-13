<template>
    <antvChart
        class="h_100"
        :render="chart.render"
        :fieldConfig="chart.fieldConfig"
        :data="chart.data"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/bar/Base.vue";
@Component({ name: "antvBarBase", components: { antvChart } })
export default class antvBarBase extends Vue {
    chart: any = {
        render: {
            scale: {
                sold: {
                    alias: "现金流(亿)",
                    nice: true
                }
            }
        },
        fieldConfig: {
            label: "genre",
            value: "sold"
        },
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
