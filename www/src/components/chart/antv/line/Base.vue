<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "../bar/Stack.vue";
// 基础折线图,继承堆叠柱状图
@Component({
    name: "ZbAntvChartLineBase"
})
export default class ZbAntvChartLineBase extends Base {
    // 默认绘制配置
    defaultDraw: Object = {
        // 绘制类型为折线图
        type: "line"
    };

    // 默认渲染配置
    defaultRender: Object = {
        // 提示
        tooltip: {
            // 是否显示 tooltips 辅助线。
            showCrosshairs: true,
            // 是否渲染 tooltipMarkers
            showMarkers: true
        }
    };
}
</script>
