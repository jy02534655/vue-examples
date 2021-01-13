<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "../Base.vue";
@Component({
    name: "ZbAntvChartPieBase"
})
export default class ZbAntvChartPieBase extends Base {
    defaultRender: Object = {
        coordinate: {
            // 饼状图使用这种坐标系
            type: "theta",
            cfg: {
                radius: 0.75
            }
        },
        scale: {
            formatter: (val: any) => {
                val = val * 100 + "%";
                return val;
            }
        },
        // 默认提示信息配置
        tooltip: {
            showTitle: false,
            showMarkers: false
        },
        //  交互模式
        interaction: "element-active"
    };
}
</script>
