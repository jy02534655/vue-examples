<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "./Stack.vue";
@Component({
    name: "ZbAntvChartBarGroups"
})
export default class ZbAntvChartBarGroups extends Base {
    defaultDraw: Object = {
        adjust: {
            type: "dodge",
            marginRatio: 0
        }
    };
}
</script>
