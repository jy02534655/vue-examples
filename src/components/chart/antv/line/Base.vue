<script lang="ts">
import { Component } from "vue-property-decorator";
import Base from "../bar/Stack.vue";
@Component({
    name: "ZbAntvChartLineBase"
})
export default class ZbAntvChartLineBase extends Base {
    defaultDraw: Object = {
        type: "line",
        color: "type"
    };

    defaultRender: Object = {
        tooltip: {
            showCrosshairs: true,
            showMarkers: true
        }
    };
}
</script>
