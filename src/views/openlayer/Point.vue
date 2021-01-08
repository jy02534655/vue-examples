<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :pointsLayer="map.pointsLayer" 点图层配置
    :point="map.point" 点配置
    :geoCode="map.geoCode" 行政区划编码 geoCode/layers必须配置一个
    @pointclick="onPointclick" 点击点位抛出事件
    -->
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :pointsLayer="map.pointsLayer"
        :point="map.point"
        :geoCode="map.geoCode"
        @pointclick="onPointclick"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";
@Component({ name: "OpenlayerPoint", components: { zbMapOpenlayers } })
export default class OpenlayerPoint extends Vue {
    map: any = {
        // 点图层配置 以下为默认配置
        pointsLayer: { zIndex: 6 },
        // 点配置
        point: {
            // 图层名称 默认配置
            name: "pointsLayer",
            // 坐标点是否Base64数据 默认配置
            isBase64Points: true,
            // 字段映射配置 以下为默认配置
            fieldConfig: {
                // 经度字段名称
                lon: "longitude",
                // 纬度字段名称
                lat: "latitude"
            },
            // 简化了style以下配置，无须创建对象直接配置即可
            // fill, 填充配置 https://openlayers.org/en/latest/apidoc/module-ol_style_Fill-Fill.html
            // image, 图片配置 通过自定义type配置即可创建对应的图形对象 https://openlayers.org/en/latest/apidoc/module-ol_style_Image-ImageStyle.html
            // stroke, 边框配置 https://openlayers.org/en/latest/apidoc/module-ol_style_Stroke-Stroke.html
            // text, 文字配置 https://openlayers.org/en/latest/apidoc/module-ol_style_Text-Text.html
            // backgroundFill, 填充背景配置 同fill
            // backgroundStroke, 边框背景配置 同stroke
            // 可以是对象或者方法
            style: ({ data }: any) => {
                // console.log(data);
                let style;
                switch (data.state) {
                    case "0":
                        // 不设置type，默认为圆形对象
                        // https://openlayers.org/en/latest/apidoc/module-ol_style_Circle-CircleStyle.html
                        style = {
                            image: {
                                fill: {
                                    color: "red"
                                },
                                radius: 3
                            }
                        };
                        break;
                    case "1":
                        // https://openlayers.org/en/latest/apidoc/module-ol_style_RegularShape.html
                        style = {
                            image: {
                                // 正方形对象
                                // 注意配置错误将不会显示
                                type: "regularShape",
                                fill: {
                                    color: "green"
                                },
                                points: 3,
                                radius: 10,
                                rotation: Math.PI / 4,
                                angle: 0
                            }
                        };
                        break;
                    case "2":
                        // 普通文字
                        // https://openlayers.org/en/latest/apidoc/module-ol_style_Style-Style.html
                        style = {
                            text: {
                                fill: {
                                    color: "blue"
                                },
                                text: data.name
                            }
                        };
                        break;
                    default:
                        // https://openlayers.org/en/latest/apidoc/module-ol_style_Icon-Icon.html
                        style = {
                            image: {
                                // 显示图标
                                type: "icon",
                                src: "./static/images/icon/icon.png",
                                scale: 0.5
                                // size: [16, 16]
                            }
                        };
                        break;
                }
                return style;
            },
            // 数据源
            data: []
        },
        geoCode: "520000"
    };

    // data 数据
    // coordinates 点击坐标
    // evt 事件对象
    // map map对象
    // t 组件对象
    onPointclick(data: any, coordinates: any, evt: any, map: any, t: any) {
        console.log("onPointclick", data, coordinates, evt, map, t);
    }

    // 点数据
    data = [
        {
            id: 1,
            name: "农牧场作业点",
            code: "520181012",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjQ2NjY2NjY3",
            latitude: "MjUuMzQ5OTk5OTk5OTk5OTk4",
            altitude: "",
            wlwid: 37,
            jobid: null,
            state: "0",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 2,
            name: "猫阡作业点",
            code: "520627008",
            deptcode: "520627",
            deptname: "沿河县",
            longitude: "MTA5LjU1",
            latitude: "MjcuMjMzMzMzMzMyOTk5OTk3",
            altitude: "",
            wlwid: 749,
            jobid: null,
            state: "0",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 3,
            name: "红枫湖作业点",
            code: "520181013",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjU2NjY2NjY2OTk5OTk5",
            latitude: "MjUuNDY2NjY2NjY3",
            altitude: "",
            wlwid: 38,
            jobid: null,
            state: "4",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 4,
            name: "黑水作业点",
            code: "520627009",
            deptcode: "520627",
            deptname: "沿河县",
            longitude: "MTA5LjUzMzMzMzMyOTk5OTk5",
            latitude: "MjcuNQ==",
            altitude: "",
            wlwid: 750,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 5,
            name: "铁厂作业点",
            code: "520181010",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjQzMzMzMzMz",
            latitude: "MjUuNTMzMzMzMzMyOTk5OTk4",
            altitude: "",
            wlwid: 35,
            jobid: null,
            state: "4",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 6,
            name: "董当作业点",
            code: "522728008",
            deptcode: "522728",
            deptname: "罗甸县",
            longitude: "MTA3Ljk0OTk5OTk5OTk5OTk5",
            latitude: "MjQuNDE2NjY2NjY2OTk5OTk4",
            altitude: "",
            wlwid: 283,
            jobid: null,
            state: "2",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 7,
            name: "卫城作业点",
            code: "520181011",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjQ0OTk5OTk5OTk5OTk5",
            latitude: "MjUuNjgzMzMzMzMz",
            altitude: "",
            wlwid: 36,
            jobid: null,
            state: "2",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 8,
            name: "犁倭作业点",
            code: "520181014",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjM4MzMzMzMz",
            latitude: "MjUuNTMzMzMzMzMyOTk5OTk4",
            altitude: "",
            wlwid: 39,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 861,
            name: "合兴作业点",
            code: "520626011",
            deptcode: "520626",
            deptname: "德江县",
            longitude: "MTA5LjE2MzMzMzMzMzMzMzMz",
            latitude: "MjcuMDE2OTQ0NDQ0NDQ0NDQ0",
            altitude: "785.",
            wlwid: 872,
            jobid: null,
            state: "0",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        }
    ];

    created() {
        // 设置数据
        this.map.point.data = this.data;
    }
}
</script>