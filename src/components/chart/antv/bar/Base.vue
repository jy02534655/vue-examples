<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import { defaultsDeep } from "@/components/util";
import Base from "../Base.vue";
// 基础柱状图，继承基础图表
@Component({
    name: "ZbAntvChartBarBase"
})
export default class ZbAntvChartBarBase extends Base {
    // 图例配置
    // 默认 返回valueField配置值
    // 1 返回 displayField配置值*valueField配置值
    // 不同的坐标系需要返回不同的值
    @Prop({ default: 1 })
    readonly positionType!: any;

    // 默认渲染配置
    defaultRender: Object = {
        // 提示
        tooltip: {
            // 是否合并当前点对应的所有数据并展示
            shared: true,
            // 是否渲染 tooltipMarkers
            showMarkers: false
        },
        //  交互模式
        // 鼠标移动到图例选项时，图例项高亮，对应的图形高亮
        interaction: "active-region"
    };

    // 柱状图、折线图等图表坐标轴一般为xy坐标系
    // 推荐直接使用xAxis和yAxis配置对应坐标轴
    // https://g2.antv.vision/zh/docs/api/general/axis
    defaultAxis: Object = {
        // 坐标轴线
        line: {
            // 样式
            style: {
                // 描边颜色
                stroke: "#D9D9D9"
            }
        }
    };

    // x轴配置
    @Prop()
    readonly xAxis!: any;
    // 最终配置
    get finalXAxis() {
        const me = this as any;
        return defaultsDeep(me.xAxis, me.defaultAxis);
    }
    // y轴配置
    @Prop()
    readonly yAxis!: any;
    // 最终配置
    get finalYAxis() {
        const me = this as any;
        return defaultsDeep(me.yAxis, me.defaultAxis);
    }

    // 初始化时
    initChart(chart: any) {
        const me = this as any,
            {
                // x轴配置
                finalXAxis,
                // y轴配置
                finalYAxis,
                // 文本字段名称、对应x轴
                displayField,
                // 值字段名称、对应y轴
                valueField
            } = me;
        // 设值x轴
        chart.axis(displayField, finalXAxis);
        // 设值y轴
        chart.axis(valueField, finalYAxis);
    }
}
</script>
