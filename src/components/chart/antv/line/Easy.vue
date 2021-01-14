<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "../bar/Base.vue";
// 简单折线图,继承基础柱状图
@Component({
    name: "ZbAntvChartLineEasy"
})
export default class ZbAntvChartLineEasy extends Base {
    // 默认绘制配置
    defaultDraw: Object = {
        // 绘制类型为折线图
        type: "line",
        // 单个折线图不需要设置
        color: ""
    };

    // 默认渲染配置
    defaultRender: Object = {
        tooltip: {
            // 是否渲染 tooltipMarkers
            showMarkers: true
        }
    };
}
</script>
