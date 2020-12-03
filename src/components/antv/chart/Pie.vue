<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import Base from "./Base.vue";
@Component({
    name: "ZbAntvChartPie"
})
export default class ZbAntvChartPie extends Base {
    // 坐标系默认配置
    // 可覆盖
    defaultCoordinateConfig: Object = {
        type: "theta",
        cfg: {
            radius: 0.75
        }
    };

    // 默认提示信息配置
    defaultTooltipConfig: Object = {
        showTitle: false,
        showMarkers: false
    };

    // 图例配置
    @Prop()
    readonly legendConfig!: any;

    initMap(chart: any) {
        const me = this as any,
            { legendConfig } = me;
        chart.legend(legendConfig);
        // 交互模式
        chart.interaction("element-active");
    }

    getPosition() {
        const me = this as any,
            { valueField } = me;
        return valueField;
    }
}
</script>
