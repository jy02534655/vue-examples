<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import { defaultsDeep, isBoolean } from "lodash";
import Base from "../Base.vue";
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

    defaultRender: Object = {
        tooltip: {
            shared: true,
            showMarkers: false
        },
        interaction: "active-region"
    };

    // https://g2.antv.vision/zh/docs/api/general/axis
    defaultAxis: Object = {
        line: {
            style: {
                stroke: "#D9D9D9"
            }
        }
    };
    @Prop()
    readonly xAxis!: any;
    // 最终配置
    get finalXAxis() {
        const me = this as any;
        return me.defaultsDeep(me.xAxis, me.defaultAxis);
    }

    @Prop()
    readonly yAxis!: any;
    // 最终配置
    get finalYAxis() {
        const me = this as any;
        return me.defaultsDeep(me.yAxis, me.defaultAxis);
    }

    initMap(chart: any) {
        const me = this as any,
            { finalXAxis, finalYAxis, displayField, valueField } = me;
        chart.axis(displayField, finalXAxis);
        chart.axis(valueField, finalYAxis);
    }
}
</script>
