<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "../bar/Base.vue";
@Component({
    name: "ZbAntvChartLineEasy"
})
export default class ZbAntvChartLineEasy extends Base {
    defaultDraw: Object = {
        // 图表类型
        // line 折线图
        type: "line",
        // 单个折线图不需要设置
        color: ""
    };

    defaultRender: Object = {
        tooltip: {
            showMarkers: true
        }
    };
}
</script>
