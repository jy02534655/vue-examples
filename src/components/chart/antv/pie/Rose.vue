<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import Base from "./Base.vue";
@Component({
    name: "ZbAntvChartPieRose"
})
export default class ZbAntvChartPieRose extends Base {
    // 坐标系默认配置
    // 可覆盖
    defaultRender: Object = {
        coordinate: {
            // 饼状图使用这种坐标系
            type: "polar",
            cfg: {
                innerRadius: 0.6
            }
        },
        axis: false
    };

    // 图例配置
    // 默认 返回valueField配置值
    // 1 返回 displayField配置值*valueField配置值
    // 不同的坐标系需要返回不同的值
    @Prop({ default: 1 })
    readonly positionType!: any;
}
</script>
