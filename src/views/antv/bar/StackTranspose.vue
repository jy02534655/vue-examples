<template>
    <antvChart
        class="h_100"
        :data="chart.data"
        :render="chart.render"
        :displayField="chart.displayField"
        :valueField="chart.valueField"
        :transform="chart.transform"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/bar/Stack.vue";
@Component({ name: "antvBarStackTranspose", components: { antvChart } })
export default class antvBarStackTranspose extends Vue {
    chart: any = {
        displayField: "year",
        render: {
            coordinate: {
                actions: [["transpose"]]
            },
            scale: { value: { nice: true }}
        },
        // 转换数据
        transform: function (item) {
            // 转换展开后数据将type转换为中文
            item.type = item.type == "north" ? "北方" : "南方";
        },
        // 数据
        data: [
            { year: "1996", type: "north", value: 322 },
            { year: "1996", type: "south", value: 162 },
            { year: "1997", type: "north", value: 324 },
            { year: "1997", type: "south", value: 90 },
            { year: "1998", type: "north", value: 329 },
            { year: "1998", type: "south", value: 50 },
            { year: "1999", type: "north", value: 342 },
            { year: "1999", type: "south", value: 77 },
            { year: "2000", type: "north", value: 348 },
            { year: "2000", type: "south", value: 35 },
            { year: "2001", type: "north", value: 334 },
            { year: "2001", type: "south", value: -45 },
            { year: "2002", type: "north", value: 325 },
            { year: "2002", type: "south", value: -88 },
            { year: "2003", type: "north", value: 316 },
            { year: "2003", type: "south", value: -120 },
            { year: "2004", type: "north", value: 318 },
            { year: "2004", type: "south", value: -156 },
            { year: "2005", type: "north", value: 330 },
            { year: "2005", type: "south", value: -123 },
            { year: "2006", type: "north", value: 355 },
            { year: "2006", type: "south", value: -88 },
            { year: "2007", type: "north", value: 366 },
            { year: "2007", type: "south", value: -66 },
            { year: "2008", type: "north", value: 337 },
            { year: "2008", type: "south", value: -45 },
            { year: "2009", type: "north", value: 352 },
            { year: "2009", type: "south", value: -29 },
            { year: "2010", type: "north", value: 377 },
            { year: "2010", type: "south", value: -45 },
            { year: "2011", type: "north", value: 383 },
            { year: "2011", type: "south", value: -88 },
            { year: "2012", type: "north", value: 344 },
            { year: "2012", type: "south", value: -132 },
            { year: "2013", type: "north", value: 366 },
            { year: "2013", type: "south", value: -146 },
            { year: "2014", type: "north", value: 389 },
            { year: "2014", type: "south", value: -169 },
            { year: "2015", type: "north", value: 334 },
            { year: "2015", type: "south", value: -184 }
        ]
    };
}
</script>
