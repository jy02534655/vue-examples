<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "./Base.vue";
// 面积图,继承基础折线图
@Component({
    name: "ZbAntvChartLineArea"
})
export default class ZbAntvChartLineArea extends Base {
    // 默认绘制配置
    defaultDraw: Object = {
        // 同时绘制折线图和面积图
        type: ["line", "area"]
    };
}
</script>
