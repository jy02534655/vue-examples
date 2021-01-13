<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "./Base.vue";
@Component({
    name: "ZbAntvChartLineArea"
})
export default class ZbAntvChartLineArea extends Base {
    defaultDraw: Object = {
        type: ["line", "area"]
    };
}
</script>
