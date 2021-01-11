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
import antvChart from "@/components/chart/antv/Bar.vue";
@Component({ name: "antvHome", components: { antvChart } })
export default class antvHome extends Vue {
    chart: any = {
        render: {
            coordinate: {
                actions: [["transpose"]]
            }
        },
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
