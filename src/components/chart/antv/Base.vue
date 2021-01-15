<template>
    <div></div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch, Emit } from "vue-property-decorator";
import { Chart } from "@antv/g2";
import { defaultsDeep, getListByConfig } from "@/components/util";
import { isEmpty, isArray, has, isString, forEach, isFunction } from "lodash";
import DataSet from "@antv/data-set";
// 图表基类
// 所有图表均扩展与此类
@Component({
    name: "ZbAntvChartBase"
})
export default class ZbAntvChartBase extends Vue {
    // #region  基础模块
    // 点击标注点抛出事件
    @Emit("elementclick") elementclick() {}

    // 图表对象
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
        // 图表是否自适应容器宽高
        autoFit: true,
        // 图表的内边距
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
        // 图表类型 string或者string数组
        // https://g2.antv.vision/zh/docs/api/general/geometry/#chartpointoptions
        // interval 柱状图、直方图、南丁格尔玫瑰图、饼图、条形环图（玉缺图）、漏斗图
        // point 点图、折线图中的点等
        // line 折线图、曲线图、阶梯线图等
        // area 区域图（面积图）、层叠区域图、区间区域图等
        // path 路径图，地图上的路径等
        // polygon 色块图（像素图）、热力图、地图等
        // edge 流程图、树、弧长连接图、和弦图、桑基图等
        // heatmap 热力图
        // schema  k 线图，箱型图
        type: "interval",
        // 图形配置
        // typeParams: null,
        // 颜色映射配置
        // 支持动态设值颜色
        // color: [
        //     "value",
        //     function (value) {
        //         if (value > 50) {
        //             return "red";
        //         }
        //         return "green";
        //     }
        // ],
        // 或者指定用什么字段来自动映射颜色
        // color: 'label',
        // 坐标系配置
        // https://g2.antv.vision/zh/docs/manual/concepts/geometry/overview
        // 在组件中做了数据映射，所以一般情况下只有以下两种配置
        // xy坐标系如下配置，如柱状图、折线图、南丁格尔玫瑰图
        // position:'label*value',
        // 只有一个坐标系的如下配置，如饼状图
        // position:'value',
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
        // 提示配置
        // https://g2.antv.vision/zh/docs/api/general/tooltip
        // tooltip: null,
        // 图例配置
        // https://g2.antv.vision/zh/docs/api/general/legend
        // legend: null,
        // 坐标轴配置
        // https://g2.antv.vision/zh/docs/api/general/axis
        // axis: null,
        //  交互模式配置
        // https://g2.antv.vision/zh/docs/api/general/interaction
        // interaction:null
    };
    // 最终配置
    get finalRender() {
        // console.log(defaultsDeep(this.render, this.defaultRender));
        return defaultsDeep(this.render, this.defaultRender);
    }

    // 文本字段名称
    displayField: any = "label";
    // 值字段名称
    valueField: any = "value";

    // 字段映射配置
    // 通过此配置将数据转为固定的格式
    // data:any=[{
    //     label: 'label',
    //     value: 1
    //     // 其他字段
    //     // ...params
    // }]
    @Prop()
    readonly fieldConfig!: Object;
    // 默认配置
    // 可覆盖
    defaultFieldConfig: Object = {
        label: "label",
        value: "value"
    };
    // 最终配置
    get finalFieldConfig() {
        return defaultsDeep(this.fieldConfig, this.defaultFieldConfig);
    }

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
                const data = getListByConfig(v, me.finalFieldConfig);
                // 初始化数据
                me.superSetData(me.transformData(data), data);
            }
        });
    }
    // 预留方法，供子类使用
    transformData(data: any) {
        return data;
    }

    // 设置图表数据
    superSetData(data: any, originalData: any) {
        const me = this as any,
            chart = me.chart;
        // 设置数据
        chart.data(data);
        me.setData && me.setData(chart, data, originalData);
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
        // 初始化渲染配置
        me.initChartByParams(chart, me.finalRender);
        // 开始绘制
        me.drawChart(chart, type, params);
        // 如果存在初始化方法则执行
        me.initChart && me.initChart(chart);
        // 初始化事件
        me.initEvent(chart, me.finalOn);
        // 储存图表对象
        me.chart = chart;

        // 重新绘制图表,避免布局错乱
        me.$nextTick(() => {
            chart.onResize();
        });
        // 不使用以下方案是因为抛出的事件可能会被其他组件接收到，会出现bug
        // const e = document.createEvent("Event");
        // e.initEvent("resize", true, true);
        // window.dispatchEvent(e);
    }

    /**
     * 事件监听
     * https://g2.antv.vision/zh/docs/api/general/event
     *
     * on:{
     *  // eventName 事件名称
     *  // 监听触发事件
     *  eventName:function(){}
     * }
     * 或者
     * on:{
     *  // eventName 事件名称
     *  eventName:{
     *      // 是否只监听一次
     *      isOnce:true,
     *      // 监听触发事件
     *      handler:function(){}
     *  }
     * }
     */
    @Prop()
    readonly on!: Object;
    // 默认配置
    // 可覆盖
    defaultOn: Object = {
        // 监听点击事件
        "element:click": (ev) => {
            // 获取具体数据
            const me = this as any,
                shape = ev.gEvent.shape,
                element = shape.get("element"),
                data = element.getModel().data;
            // 抛出事件
            me.elementclick(data, ev);
        }
    };
    // 最终配置
    get finalOn() {
        return defaultsDeep(this.on, this.defaultOn);
    }

    /**
     * 监听图表事件
     * https://g2.antv.vision/zh/docs/api/general/event
     * @param {any} chart 图表对象
     * @param {any} on 事件集合
     * on:{
     *  // eventName 事件名称
     *  // 监听触发事件
     *  eventName:function(){}
     * }
     * 或者
     * on:{
     *  // eventName 事件名称
     *  eventName:{
     *      // 是否只监听一次
     *      isOnce:true,
     *      // 监听触发事件
     *      handler:function(){}
     *  }
     * }
     */
    initEvent(chart: any, on: any) {
        // 遍历事件配置对象
        forEach(on, (item: any, key: string) => {
            let onFun = "on",
                // 事件处理方法
                handler;
            // 如果配置的是方法
            if (isFunction(item)) {
                // 直接赋值
                handler = item;
            } else {
                // 如果是对象
                handler = item.handler;
                // 是否只监听一次
                if (item.isOnce) {
                    onFun = "once";
                }
            }
            // 根据配置监听事件
            chart[onFun](key, handler);
        });
    }

    /**
     * 绘制图表
     * @param {any} chart 图表对象/绘制对象
     * @param {any} type 图表类型 string或者string数组
     * @param {any} {
     * typeParams 图形配置,
     * https://g2.antv.vision/zh/docs/api/general/geometry/#chartpointoptions
     * ...params 配置
     * }
     */
    drawChart(chart: any, type: any, { typeParams = {}, ...params } = {}) {
        // 如果是字符串类型
        if (isString(type)) {
            // 转换为数组
            type = [type];
        }
        // 遍历数组
        type.forEach((name: any) => {
            // 根据类型进行绘制
            const container = chart[name](typeParams);
            // 初始化绘制配置
            this.initChartByParams(container, params);
        });
    }

    // 坐标系配置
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
    initChartByParams(chart: any, params: any = {}) {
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

    /** 展开数据
     * https://g2.antv.vision/zh/docs/manual/dataset/overview
     * 初始化图表 渲染/绘制 配置
     * @param {any} data 数据源
     * @param {any} fields 需要展开的字段
     * @return {*} 展开后数据
     */
    transformFoldData(data: any, fields: any) {
        const dv = new DataSet.DataView().source(data);
        dv.transform({
            type: "fold",
            // 展开字段集
            fields,
            // key字段
            key: "type",
            // value字段
            value: "value"
        });
        return dv.rows;
    }
}
</script>

