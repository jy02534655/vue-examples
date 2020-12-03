<script lang="ts">
import { Component, Prop } from "vue-property-decorator";
import Base from "./Base.vue";
@Component({
    name: "ZbAntvChartBar"
})
export default class ZbAntvChartBar extends Base {
    // 是否交换xy轴
    @Prop({
        default: false
    })
    isTranspose!: boolean;

    /**
     * 初始化地图
     * @description
     */
    initMap(chart: any) {
        const me = this as any;
        if (me.isTranspose) {
            chart.coordinate().transpose();
        }
    }
    getPosition() {
        const me = this as any,
            { valueField, displayField } = me;
        return `${displayField}*${valueField}`;
    }
}
</script>
