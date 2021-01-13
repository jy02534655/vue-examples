<template>
    <div></div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch } from "vue-property-decorator";
import { Chart } from "@antv/g2";
import {
    defaultsDeep,
    isEmpty,
    isArray,
    has,
    isString,
    forEach,
    isBoolean
} from "lodash";
import DataSet from "@antv/data-set";
@Component({
    name: "ZbAntvChartBase"
})
export default class ZbAntvChartBase extends Vue {
    // 定义图表对象
    chart: any = null;
    // 获取图表对象
    getChart() {
        return this.chart;
    }

    // 图表基础配置
    // https://g2.antv.vision/zh/docs/api/general/chart
    @Prop()
    readonly config!: Object;
    // 默认配置
    // 可覆盖
    defaultConfig: Object = {
        autoFit: true,
        padding: [20, 20, 95, 80]
        // 这样设置可以解决图表内容太小变形问题
        // padding: "auto"
    };
    // 最终配置
    get finalConfig() {
        return defaultsDeep(this.config, this.defaultConfig);
    }

    // 图表绘制配置
    @Prop()
    readonly draw!: Object;
    // 默认配置
    // 可覆盖
    defaultDraw: Object = {
        // 图表类型 只能是字符串类型
        // interval 柱状图饼状图
        // line     折线图
        // area 面积图
        // 可以为数组
        type: "interval",
        // 数据调整方式
        // https://g2.antv.vision/zh/docs/api/general/adjust/#gatsby-focus-wrapper
        adjust: "stack"
    };
    // 最终配置
    get finalDraw() {
        const me = this as any,
            params = me.defaultDraw;
        if (!has(params, "color")) {
            // 如果配置中没有配置color,默认使用displayField的配置
            params.color = me.displayField;
        }
        if (!has(params, "position")) {
            // 如果配置中没有配置position,根据positionType生成配置
            params.position = me.getPosition();
        }
        // console.log(defaultsDeep(this.draw, params));
        return defaultsDeep(this.draw, params);
    }

    // 图表渲染配置
    @Prop()
    readonly render!: Object;
    // 默认配置
    // 可覆盖
    defaultRender: Object = {
        // 坐标系配置
        // https://g2.antv.vision/zh/docs/api/general/coordinate/#gatsby-focus-wrapper
        // coordinate: {
        //     // 坐标系的变换
        //     // https://g2.antv.vision/zh/docs/manual/concepts/coordinate/#%E5%9D%90%E6%A0%87%E7%B3%BB%E7%9A%84%E5%8F%98%E6%8D%A2
        //     actions: [["transpose"]]
        // }
        // 度量配置
        // https://g2.antv.vision/zh/docs/api/general/scale
        // scale: null,
        // 提示
        // https://g2.antv.vision/zh/docs/api/general/tooltip
        // tooltip: null,
        // 图例
        // https://g2.antv.vision/zh/docs/api/general/legend
        // legend: null,
        // 坐标轴
        // https://g2.antv.vision/zh/docs/api/general/axis
        // axis: null,
        //  交互模式
        // https://g2.antv.vision/zh/docs/api/general/interaction
        // interaction:null,
        // 图例
        // https://g2.antv.vision/zh/docs/api/general/legend
        // legend: null
    };
    // 最终配置
    get finalRender() {
        // console.log(defaultsDeep(this.render, this.defaultRender));
        return defaultsDeep(this.render, this.defaultRender);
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
    @Prop()
    transform!: Function;
    // 数据源
    @Prop()
    data!: any;
    // 监听数据源变化，实时设值数据
    @Watch("data", { immediate: true })
    updatedData(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            if (!isEmpty(v)) {
                if (me.transform) {
                    forEach(v, me.transform);
                }
                // 初始化数据
                me.superSetData(v);
            }
        });
    }
    // 预留方法，供子类使用
    transformData(data: any) {
        return data;
    }
    // 设置图表数据
    superSetData(data: any) {
        const me = this as any,
            chart = me.chart;
        // 设置数据
        chart.data(data);
        // me.setData && me.setData(chart, data);
        // 展示图表
        chart.render();
    }

    /**
     * @description
     */
    mounted() {
        // 初始化图表
        this.superInitMap();
    }
    /**
     * 初始化图表
     * @description
     */
    superInitMap() {
        const me = this as any,
            {
                // 基础配置
                finalConfig,
                // 绘制配置
                finalDraw
            } = me,
            {
                // 绘制类型
                type,
                // 绘制配置
                ...params
            } = finalDraw,
            // 初始化图表
            chart: any = new Chart({
                container: me.$el,
                ...finalConfig
            });
        // 解决宽度自适应问题
        const e = document.createEvent("Event");
        e.initEvent("resize", true, true);
        window.dispatchEvent(e);
        // 初始化渲染配置
        me.initChart(chart, me.finalRender);
        // 开始绘制
        me.drawChart(chart, type, params);
        me.initMap && me.initMap(chart);
        // 储存图表对象
        me.chart = chart;
    }

    /**
     * 绘制图表
     * @param {any} chart 图表对象/绘制对象
     * @param {any} type 渲染类型
     * @param {any} params 配置
     */
    drawChart(chart: any, type: any, params: any) {
        if (isString(type)) {
            type = [type];
        }
        type.forEach((name: any) => {
            const container = chart[name]();
            // 初始化绘制配置
            this.initChart(container, params);
        });
    }

    // 图例配置
    // 默认返回valueField配置值
    // 1 返回 displayField配置值*valueField配置值
    // 不同的坐标系需要返回不同的值
    @Prop()
    readonly positionType!: any;
    // 获取坐标轴配置
    getPosition() {
        const { valueField, displayField, positionType } = this;
        // 默认 返回valueField配置值
        let position = valueField;
        if (positionType == 1) {
            // 返回displayField配置值*valueField配置值
            position = `${displayField}*${valueField}`;
        }
        return position;
    }

    /**
     * 初始化图表 渲染/绘制 配置
     * @param {any} chart 图表对象/绘制对象
     * @param {any} params 配置
     */
    initChart(chart: any, params: any = {}) {
        // 遍历配置
        for (const key in params) {
            // 获取配置
            const data = params[key];
            if (isArray(data)) {
                // 如果配置是数组
                // 如shape:["name", "text"]
                // 转换为shape("name", "text")
                // 第二个参数可以是方法
                const [field, value] = data;
                chart[key](field, value);
            } else {
                // 普通模式调用
                chart[key](data);
            }
        }
    }

    defaultsDeep(params: any, defaultParams) {
        if (isBoolean(params)) {
            return params;
        }
        return defaultsDeep(params, defaultParams);
    }

    // https://g2.antv.vision/zh/docs/manual/dataset/overview
    transformFoldData(data: any, fields: any) {
        const dv = new DataSet.DataView().source(data);
        dv.transform({
            type: "fold",
            fields, // 展开字段集
            key: "type", // key字段
            value: "value" // value字段
        });
        return dv.rows;
    }
}
</script>

