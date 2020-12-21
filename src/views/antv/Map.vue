<template>
    <div class="h_100 container">
        <!--
            // 区域数据
            :data="data"
            // 区域颜色配置
            :color="map.color"
            // 地图配置
            :sceneConfig="map.sceneConfig"
            // 点位配置
            :points="map.points"
            // 点位数据配置
            :pointsData="pointsData"
            // 线路数据配置
            :routeData="routeData"
            // 线路与线路点位配置
            :routes="map.routes"
            // 线路图线配置
            :routesLine="map.routesLine"
            // 图片配置
            :imgData="map.imgData"
            // 区域点击事件
            @areaClick="openDialog"
            // 区域点击失去事件
            @areaUnpick="unpickEvent"
            // 点位点击事件
            @pointsClick="onPointsClick"
            // 点击路径标点方法
            @routeClick="onRouteClick"
         -->
        <antvMapC
            class="h_100"
            :data="data"
            :color="map.color"
            :sceneConfig="map.sceneConfig"
            :points="map.points"
            :pointsData="pointsData"
            :routeData="routeData"
            :routes="map.routes"
            :routesLine="map.routesLine"
            :imgData="map.imgData"
            @areaClick="openDialog"
            @areaUnpick="unpickEvent"
            @pointsClick="onPointsClick"
            @routeClick="onRouteClick"
        >
        </antvMapC>
        <div class="legend-container">
            <div
                v-for="(item, index) in legendData"
                :key="index"
                class="bh bstart"
            >
                <div
                    :style="{
                        backgroundColor: `${item.color}`
                    }"
                    class="color-el"
                ></div>
                <div class="text">{{ item.name }}</div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvMapC from "@/components/antv/map/Base.vue";

@Component({ name: "antvMap", components: { antvMapC } })
export default class antvMap extends Vue {
    map: any = {
        routes: {
            isBase64Points: false,
            // 起点经度字段名称
            startlonName: "start.longitude",
            // 起点纬度字段名称
            startlatName: "start.latitude",
            // 终点经度字段名称
            endlonName: "end.longitude",
            // 终点纬度字段名称
            endlatName: "end.latitude",
            shape: [
                "isStart*isDanger",
                function (isStart: boolean, isDanger: boolean) {
                    if (isStart) {
                        // 如果是起点，返回起点图标
                        return "warehouse";
                    } else if (isDanger) {
                        // 如果是终点但是异常
                        return "abnormal";
                    }
                    // 如果是终点
                    return "normal";
                }
            ]
        },
        points: {
            animate: {
                // 水波速度（越大越快）
                speed: 0.5,
                // 水波环数
                rings: 1
            },
            // 颜色
            color: "red",
            // 大小
            size: 20
        },
        routesLine: {
            size: 3,
            color: [
                "isDanger",
                function (isDanger: boolean) {
                    console.log(isDanger);
                    // 如果是终点
                    return isDanger ? "#FF0000" : "#6AEE93";
                }
            ]
        },
        sceneConfig: {
            minZoom: 3,
            maxZoom: 3
        },
        imgData: [
            ["warehouse", "./static/images/map/warehouse.png"],
            ["normal", "./static/images/map/normal.png"],
            ["abnormal", "./static/images/map/abnormal.png"]
        ],
        color: function ({ value }: any) {
            if (value >= 100) {
                return "#1CA4A0";
            } else if (value >= 90) {
                return "#98E000";
            } else if (value >= 70) {
                return "#FFFF00";
            } else if (value >= 60) {
                return "#FF9600";
            } else if (value > 0) {
                return "#FF4200";
            }
            return "#FFFFFF";
        }
    };

    data: any = [
        {
            name: "云南省",
            code: 530000,
            value: 94
        },
        {
            name: "黑龙江省",
            code: 230000,
            value: 100
        },
        {
            name: "贵州省",
            code: 520000,
            value: 100
        },
        {
            name: "北京市",
            code: 110000,
            value: 100
        },
        {
            name: "河北省",
            code: 130000,
            value: 100
        },
        {
            name: "山西省",
            code: 140000,
            value: 92
        },
        {
            name: "吉林省",
            code: 220000,
            value: 93
        },
        {
            name: "宁夏回族自治区",
            code: 640000,
            value: 100
        },
        {
            name: "辽宁省",
            code: 210000,
            value: 100
        },
        {
            name: "海南省",
            code: 460000,
            value: 100
        },
        {
            name: "内蒙古自治区",
            code: 150000,
            value: 65
        },
        {
            name: "天津市",
            code: 120000,
            value: 98
        },
        {
            name: "新疆维吾尔自治区",
            code: 650000,
            value: 65
        },
        {
            name: "上海市",
            code: 310000,
            value: 100
        },
        {
            name: "陕西省",
            code: 610000,
            value: 100
        },
        {
            name: "甘肃省",
            code: 620000,
            value: 100
        },
        {
            name: "安徽省",
            code: 340000,
            value: 100
        },
        {
            name: "香港特别行政区",
            code: 810000,
            value: 0
        },
        {
            name: "广东省",
            code: 440000,
            value: 95
        },
        {
            name: "河南省",
            code: 410000,
            value: 0
        },
        {
            name: "湖南省",
            code: 430000,
            value: 96
        },
        {
            name: "江西省",
            code: 360000,
            value: 96
        },
        {
            name: "四川省",
            code: 510000,
            value: 63
        },
        {
            name: "广西壮族自治区",
            code: 450000,
            value: 100
        },
        {
            name: "江苏省",
            code: 320000,
            value: 100
        },
        {
            name: "澳门特别行政区",
            code: 820000,
            value: 100
        },
        {
            name: "浙江省",
            code: 330000,
            value: 100
        },
        {
            name: "山东省",
            code: 370000,
            value: 0
        },
        {
            name: "青海省",
            code: 630000,
            value: 0
        },
        {
            name: "重庆市",
            code: 500000,
            value: 100
        },
        {
            name: "福建省",
            code: 350000,
            value: 100
        },
        {
            name: "湖北省",
            code: 420000,
            value: 100
        },
        {
            name: "西藏自治区",
            code: 540000,
            value: 55
        },
        {
            name: "台湾省",
            code: 710000,
            value: 100
        }
    ];
    legendData = [
        { name: "未填报", color: "#FFFFFF" },
        { name: "=100", color: "#1CA4A0" },
        { name: ">=90", color: "#98E000" },
        { name: ">=70", color: "#FFFF00" },
        { name: ">=60", color: "#FF9600" },
        { name: "<60", color: "#FF4200" }
    ];
    pointsData = [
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
            state: "1",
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
            name: "铁 厂作业点",
            code: "520181010",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjQzMzMzMzMz",
            latitude: "MjUuNTMzMzMzMzMyOTk5OTk4",
            altitude: "",
            wlwid: 35,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 6,
            name: "董 当作业点",
            code: "522728008",
            deptcode: "522728",
            deptname: "罗甸县",
            longitude: "MTA3Ljk0OTk5OTk5OTk5OTk5",
            latitude: "MjQuNDE2NjY2NjY2OTk5OTk4",
            altitude: "",
            wlwid: 283,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 7,
            name: "卫 城作业点",
            code: "520181011",
            deptcode: "520181",
            deptname: "清镇市",
            longitude: "MTA3LjQ0OTk5OTk5OTk5OTk5",
            latitude: "MjUuNjgzMzMzMzMz",
            altitude: "",
            wlwid: 36,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 8,
            name: "犁 倭作业点",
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
            id: 9,
            name: "洛 晚作业点",
            code: "522327009",
            deptcode: "522327",
            deptname: "册亨县",
            longitude: "MTA2Ljg5OTk5OTk5OTk5OTk5",
            latitude: "MjMuODQ5OTk5OTk5OTk5OTk4",
            altitude: "",
            wlwid: 499,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            id: 10,
            name: "沉 洪作业点",
            code: "522327007",
            deptcode: "522327",
            deptname: "册亨县",
            longitude: "MTA2LjczMzMzMzMz",
            latitude: "MjMuOTE2NjY2NjY2OTk5OTk4",
            altitude: "",
            wlwid: 497,
            jobid: null,
            state: "1",
            spare1: null,
            spare2: null,
            spare3: null,
            spare4: null
        },
        {
            longitude: "MTA3LjM1",
            latitude: "MjUuNDE2NjY2NjY2OTk5OTk4"
        }
    ];

    routeData = [
        {
            isDanger: true,
            start: {
                longitude: "91.111891",
                latitude: "29.662557"
            },
            end: {
                longitude: "97.342625",
                latitude: "37.373799"
            }
        },
        {
            isDanger: false,
            start: {
                longitude: "92.111891",
                latitude: "29.662557"
            },
            end: {
                longitude: "104.067923",
                latitude: "30.679943"
            }
        },
        {
            start: {
                longitude: "99.111891",
                latitude: "29.662557"
            }
        },
        {
            start: {
                longitude: "101.067923",
                latitude: "30.679943"
            }
        }
    ];

    openDialog(val: any) {
        console.log("触发事件");
    }
    unpickEvent() {}
    onPointsClick(ev: any, data: any) {
        console.log(ev, data);
    }
    onRouteClick(ev: any, data: any) {
        console.log(ev, data);
    }
}
</script>
<style scoped lang="scss">
.container {
    position: relative;
    .legend-container {
        position: absolute;
        bottom: 100px;
        left: 100px;
        .color-el {
            width: 38px;
            height: 13px;
        }
        .text {
            font-size: 12px;
            margin-left: 10px;
        }
    }
}
</style>
