<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "./Base.vue";
// 堆叠柱状图，继承基础柱状图
@Component({
    name: "ZbAntvChartBarStack"
})
export default class ZbAntvChartBarStack extends Base {
    // 默认绘制配置
    defaultDraw: Object = {
        // 通过分组类型区分颜色
        color: "type"
    };

    // 字段映射配置
    defaultFieldConfig: Object = {
        // 新增分组类型映射，用于处理多个分类
        type: "type"
    };
}
</script>
