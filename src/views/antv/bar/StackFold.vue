<template>
    <!--
        ref="antvChart"
        class="h_100" 高度100%
        :render="chart.render" 渲染配置
        :fieldConfig="chart.fieldConfig" 字段映射配置
        :transform="chart.transform" 数据处理方法
        :data="chart.data" 数据源
         -->
    <antvChart
        ref="antvChart"
        class="h_100"
        :render="chart.render"
        :fieldConfig="chart.fieldConfig"
        :transform="chart.transform"
        :data="chart.data"
    >
    </antvChart>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/chart/antv/bar/Stack.vue";
@Component({ name: "antvBarStackFold", components: { antvChart } })
export default class antvBarStackFold extends Vue {
    chart: any = {
        // 渲染配置
        render: {
            // 度量配置
            scale: {
                // 通过fieldConfig把数据映射到了value上
                // 所以这里配置value即可
                value: {
                    // 自动调整 min、max
                    nice: true
                }
            }
        },
        // 字段映射配置
        fieldConfig: {
            label: "year"
        },
        // 数据处理方法
        transform: function (item) {
            // 转换展开后数据将type转换为中文
            item.type = item.type == "north" ? "北方" : "南方";
        },
        // 数据
        data: []
    };
    // 在mounted中对数据做了处理
    data: any = [
        { year: "1996", north: 322, south: 162 },
        { year: "1997", north: 324, south: 90 },
        { year: "1998", north: 329, south: 50 },
        { year: "1999", north: 342, south: 77 },
        { year: "2000", north: 348, south: 35 },
        { year: "2001", north: 334, south: -45 },
        { year: "2002", north: 325, south: -88 },
        { year: "2003", north: 316, south: -120 },
        { year: "2004", north: 318, south: -156 },
        { year: "2005", north: 330, south: -123 },
        { year: "2006", north: 355, south: -88 },
        { year: "2007", north: 366, south: -66 },
        { year: "2008", north: 337, south: -45 },
        { year: "2009", north: 352, south: -29 },
        { year: "2010", north: 377, south: -45 },
        { year: "2011", north: 383, south: -88 },
        { year: "2012", north: 344, south: -132 },
        { year: "2013", north: 366, south: -146 },
        { year: "2014", north: 389, south: -169 },
        { year: "2015", north: 334, south: -184 }
    ];

    mounted() {
        const me = this as any,
            antvChart = me.$refs.antvChart;
        // 根据配置会把data: [{ year: "1996", north: 322, south: 162 }]展开为
        // data: [
        //     { year: "1996", type: "north", value: 322, south: 162 },
        //     { year: "1996", type: "south", value: 162, south: 162 }
        me.chart.data = antvChart.transformFoldData(me.data, [
            "north",
            "south"
        ]);
    }
}
</script>
