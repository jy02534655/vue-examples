<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import Base from "./Base.vue";
@Component({
    name: "ZbAntvChartBar"
})
export default class ZbAntvChartBar extends Base {
    // 图例配置
    // 默认 返回valueField配置值
    // 1 返回 displayField配置值*valueField配置值
    // 不同的坐标系需要返回不同的值
    @Prop({ default: 1 })
    readonly positionType!: any;
}
</script>
