<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import Bar from "./Bar.vue";
@Component({
    name: "ZbAntvChartLine"
})
export default class ZbAntvChartLine extends Bar {
        // 图表类型 默认为interval
    @Prop({
        default: "line"
    })
    type!: any;
    // 折线图不需要设置颜色
    initColor() {}
}
</script>
