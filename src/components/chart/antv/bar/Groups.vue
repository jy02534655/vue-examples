<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "./Stack.vue";
// 分组柱状图，继承堆叠柱状图
@Component({
    name: "ZbAntvChartBarGroups"
})
export default class ZbAntvChartBarGroups extends Base {
    // 默认绘制配置
    defaultDraw: Object = {
        // 数据调整方式
        adjust: {
            // 分组散开，将同一个分类的数据进行分组在一个范围内均匀分布，例如分组柱状图
            type: "dodge",
            // 只对 'dodge' 类型生效,控制一个分组中柱子之间的间距
            marginRatio: 0
        }
    };
}
</script>
