<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "../Base.vue";
// 基础饼图，继承基础图表
@Component({
    name: "ZbAntvChartPieBase"
})
export default class ZbAntvChartPieBase extends Base {
    // 默认图表基础配置
    defaultConfig: Object = {
        // 设置为自动或内边距完全一致
        // 这样避免有其他子图表时定位错误
        padding: "auto"
    };
    // 默认渲染配置
    defaultRender: Object = {
        // 坐标系配置
        coordinate: {
            // 饼状图使用这种坐标系
            type: "theta",
            cfg: {
                // 圆环大小
                radius: 0.75
            }
        },
        // 提示
        tooltip: {
            // 是否展示 tooltip 标题。
            showTitle: false,
               // 是否渲染 tooltipMarkers
            showMarkers: false
        },
        //  交互模式
        interaction: "element-active"
    };
}
</script>
