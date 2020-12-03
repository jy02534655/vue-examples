<template>
    <antvChart
        class="h_100"
        :data="chart.data"
        :displayField="chart.displayField"
        :valueField="chart.valueField"
        :isTranspose="chart.isTranspose"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/antv/chart/Line.vue";
@Component({ name: "antvLine", components: { antvChart } })
export default class antvLine extends Vue {
    chart: any = {
        // isTranspose: true,
        displayField: "genre",
        valueField: "sold",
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
