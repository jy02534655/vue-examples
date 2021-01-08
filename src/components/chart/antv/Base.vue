<template
>
    <div>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch } from "vue-property-decorator";
import { Chart } from "@antv/g2";
import { defaults, isString } from "lodash";
@Component({
    name: "ZbAntvChartBase"
})
export default class ZbAntvChartBase extends Vue {
    // 定义地图对象
    chart: any = null;

    // 图表类型
    // interval 柱状图饼状图
    // line     折线图
    @Prop({
        default: "interval"
    })
    type!: any;

    // 图表基础配置
    @Prop()
    readonly config!: Object;
    // 图表默认配置
    // 可覆盖
    defaultConfig: Object = {
        autoFit: true,
        padding: [20, 20, 95, 80]
    };
    // 最终图表配置
    get baseConfig() {
        return defaults(this.config, this.defaultConfig);
    }

    // 图表文字配置
    @Prop()
    readonly labelConfig!: Object;

    // 数据调整方式
    @Prop({
        default: "stack"
    })
    readonly adjustConfig!: any;

    // 坐标系基础配置
    @Prop()
    readonly coordinateConfig!: Object;
    // 坐标系默认配置
    // 可覆盖
    // CoordinateOption.type 坐标系类型：

    // cartesian / rect：笛卡尔坐标系，G2 默认的坐标系 chart.coordinate('rect')
    // polar：极坐标系 chart.coordinate('polar')
    // helix：螺旋坐标系，基于阿基米德螺旋线 chart.coordinate('helix')
    // theta：一种特殊的极坐标系，半径长度固定，仅仅将数据映射到角度，常用于饼图的绘制。 chart.coordinate('theta')  或者 chart.coordinate('polar').transpose()
    defaultCoordinateConfig: Object = {};
    // 最终坐标系配置
    get baseCoordinateConfig() {
        return defaults(this.coordinateConfig, this.defaultCoordinateConfig);
    }

    // 度量配置
    @Prop()
    readonly scaleConfig!: Object;

    // 提示信息配置
    @Prop()
    readonly tooltipConfig!: Object;
    // 默认提示信息配置
    defaultTooltipConfig: Object = {};
    // 最终提示信息配置
    get baseTooltipConfig() {
        return defaults(this.tooltipConfig, this.defaultTooltipConfig);
    }


    // 类型字段名称
    @Prop({
        default: "label"
    })
    displayField!: string;

    // 值字段名称
    @Prop({
        default: "value"
    })
    valueField!: any;

    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;
    // 监听数据源变化，实时设值数据
    @Watch("data", { immediate: true })
    updatedData(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            me.superSetData(v);
        });
    }
    /**
     * @description
     */
    mounted() {
        // 初始化地图
        this.superInitMap();
    }
    /**
     * 初始化地图
     * @description
     */
    superInitMap() {
        const me = this as any,
            { baseConfig, type } = me,
            chart: any = new Chart({
                container: me.$el,
                ...baseConfig
            });
        if (type && isString(type)) {
            const {
                    valueField,
                    scaleConfig,
                    adjustConfig,
                    labelConfig,
                    baseCoordinateConfig,
                    baseTooltipConfig,
                    type
                } = me,
                position = me.getPosition();
            const container = chart[type]()
                .position(position)
                .label(valueField, labelConfig)
                .adjust(adjustConfig);
            me.initColor(container);
            // 配置坐标系
            chart.coordinate(baseCoordinateConfig);
            // 配置度量
            chart.scale(valueField, scaleConfig);
            // 配置提示信息
            chart.tooltip(baseTooltipConfig);
        }
        me.initMap && me.initMap(chart);
        me.chart = chart;
    }

    initColor(container: any) {
        const displayField = this.displayField;
        container.color(displayField);
    }
    superSetData(data: any) {
        const me = this as any,
            chart = me.chart;
        chart.data(data);
        me.setData && me.setData(chart, data);
        chart.render();
    }

    getChart() {
        return this.chart;
    }
}
</script>

