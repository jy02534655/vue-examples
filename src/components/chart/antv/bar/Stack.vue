<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "./Base.vue";
@Component({
    name: "ZbAntvChartBarStack"
})
export default class ZbAntvChartBarStack extends Base {
    defaultRender: Object = {
        axis: { subTickLine: true }
    };

    defaultDraw: Object = {
        type: "interval",
        color: "type"
    };

    defaultFieldConfig: Object = {
        type: "type"
    };
}
</script>
