<template>
    <!--
        class="h_100" 高度100%
        :render="chart.render" 渲染配置
        :fieldConfig="chart.fieldConfig" 字段映射配置
        :transform="chart.transform" 数据处理方法
        :data="chart.data" 数据源
         -->
    <antvChart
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
import antvChart from "@/components/chart/antv/line/Area.vue";
@Component({ name: "antvLineArea", components: { antvChart } })
export default class antvLineArea extends Vue {
    chart: any = {
        // 渲染配置
        render: {
            // 度量配置
            scale: {
                // 通过fieldConfig把数据映射到了label上
                // 所以这里配置label即可
                label: {
                    // 输出域、值域，表示在绘图范围内可用于绘制的范围。
                    range: [0, 1]
                },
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
