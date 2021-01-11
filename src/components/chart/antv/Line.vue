<script lang="ts">
import { Component } from "vue-property-decorator";
import Bar from "./Bar.vue";
@Component({
    name: "ZbAntvChartLine"
})
export default class ZbAntvChartLine extends Bar {
    defaultDraw: Object = {
        // 图表类型
        // line 折线图
        type: "line",
        // 单个折线图不需要设置
        color: ""
    };
}
</script>
