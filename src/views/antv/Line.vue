<template>
    <antvChart
        class="h_100"
        :data="chart.data"
        :render="chart.render"
        :displayField="chart.displayField"
        :valueField="chart.valueField"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/Line.vue";
@Component({ name: "antvLine", components: { antvChart } })
export default class antvLine extends Vue {
    chart: any = {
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
