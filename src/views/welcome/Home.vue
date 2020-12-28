<template>
    <zbMapOpenlayers
        ref="map"
        class="h_100"
        :center="map.center"
        :viewConfig="map.viewConfig"
        :layers="map.layers"
        :geoCode="map.geoCode"
        :point="map.point"
        :drawList="map.drawList"
        :modifyData="modifyData"
        :modifyCenter="map.modifyCenter"
        :imageStaticData="map.imageStaticData"
        @pointclick="onPointclick"
        @drawend="onDrawend"
    >
    </zbMapOpenlayers>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import zbMapOpenlayers from "@/components/map/openlayers/main.vue";

@Component({ name: "index", components: { zbMapOpenlayers } })
export default class index extends Vue {
    map: any = {
        modifyCenter: [107, 27],
        // center: [0, 0],
        viewConfig: {
            // extent: [100, 25, 110, 35]
        },
        // layers: [
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:dx",
        //         type: "base",
        //         title: "电子"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:dz",
        //         type: "base",
        //         title: "地形"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:wx",
        //         type: "base",
        //         title: "卫星"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:heliu",
        //         type: "map",
        //         title: "河流"
        //     },
        //     {
        //         url: "http://11.1.1.92:47880/geoserver/ls/wms",
        //         layers: "ls:xian",
        //         type: "map",
        //         title: "区k划线"
        //     }
        // ],
        // layers: [
        //     {
        //         url: "http://11.1.1.49:9013/geoserver/gzwlw/wms",
        //         layers: "gzwlw:city_region",
        //         type: "base",
        //         title: "市级"
        //     },
        //     {
        //         url: "http://11.1.1.49:9013/geoserver/gzwlw/wms",
        //         layers: "gzwlw:county_region",
        //         type: "base",
        //         title: "县级"
        //     }
        // ],
        imageStaticData: [
            {
                imageExtent: ["102.599", "22.79", "163.219", "30.13"],
                url:
                    "http://11.1.1.49:18122//warn-data/radar_img//PUZZLE/20200724/202007240648.png"
            }
        ],
        point: {
            style: ({ data }: any) => {
                // console.log(data);
                return {
                    image: {
                        fill: {
                            color: ["red", "green", "blue", "gray"][data.state]
                        },
                        radius: 3
                    }
                };
            }
        },
        drawList: ["line", "polygon", "circle", "clear"],
        // geo例子
        geoCode: "520000"
    };

    pointData: any = [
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
            id: 861,
            name: "合 兴作业点",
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
    modifyData: any = [
        {
            id: "1",
            type: "1",
            name: "T00014",
            startRadius: "10000.0",
            endRadius: "30000.0",
            startAngle: "-45.0",
            endAngle: "14.0"
        },
        {
            id: "2",
            type: "1",
            name: "T00012",
            startRadius: "10000.0",
            endRadius: "100000.0",
            startAngle: "240.0", // -120
            endAngle: "255.0" // -105
        },
        {
            id: "3",
            type: "1",
            name: "T00013",
            startRadius: "10000.0",
            endRadius: "20000.0",
            startAngle: "-135.0",
            endAngle: "14.0"
        },
        {
            id: "4",
            type: "1",
            name: "T00016",
            startRadius: "20000.0",
            endRadius: "30000.0",
            startAngle: "210.0", // -150
            endAngle: "270.0" // -90
        },
        {
            id: "5",
            type: "2",
            name: "T00018",
            startRadius: "30000.0",
            endRadius: "100000.0",
            startAngle: "165.0",
            endAngle: "180.0"
        },
        {
            id: "6",
            type: "1",
            name: "T00017",
            startRadius: "30000.0",
            endRadius: "100000.0",
            startAngle: "59.0",
            endAngle: "75.0"
        },
        {
            id: "7",
            type: "1",
            name: "T00019",
            startRadius: "40000.0",
            endRadius: "100000.0",
            startAngle: "59.0",
            endAngle: "90.0"
        },
        {
            id: "8",
            type: "1",
            name: "T00015",
            startRadius: "20000.0",
            endRadius: "50000.0",
            startAngle: "14.0",
            endAngle: "45.0"
        },
        {
            id: "9",
            type: "2",
            name: "T00010",
            startRadius: "10000.0",
            endRadius: "60000.0",
            startAngle: "0.0",
            endAngle: "14.0"
        },
        {
            id: "10",
            type: "1",
            name: "T00011",
            startRadius: "10000.0",
            endRadius: "30000.0",
            startAngle: "225.0",
            endAngle: "270.0"
        },
        {
            id: 0,
            name: "",
            type: 0,
            startRadius: 0,
            endRadius: 0,
            startAngle: null,
            endAngle: null
        }
    ];
    onPointclick(data: any, coordinates: any) {
        console.log(data, coordinates);
    }
    onDrawend(list: any) {
        console.log(list);
    }
    created() {
        const me = this as any,
            data = me.pointData;
        //   {
        //     id: 1,
        //     name: "农牧场作业点",
        //     code: "520181012",
        //     deptcode: "520181",
        //     deptname: "清镇市",
        //     longitude: "MTA3LjQ2NjY2NjY3",
        //     latitude: "MjUuMzQ5OTk5OTk5OTk5OTk4",
        //     altitude: "",
        //     wlwid: 37,
        //     jobid: null,
        //     state: "0",
        //     spare1: null,
        //     spare2: null,
        //     spare3: null,
        //     spare4: null
        // },
        me.map.point.data = data;
        // // 读取全国数据用来生成下载指令去下载geo数据
        // // https://github.com/GitWuJun/GeoJsonFileCrawler 这里的工具下载
        // jsonStore.getGeo("230100").then(({ features }: any) => {
        //     console.log(features);
        //     features.forEach(({ properties }: any) => {
        //         // 排除掉没名字的全国
        //         if (properties.name) {
        //             console.log(`::下载`, properties.name);
        //             console.log(`npm run server `, properties.adcode);
        //         }
        //     });
        // });
        // setTimeout(() => {
        //     me.map.imageStaticData = [
        //         {
        //             imageExtent: ["106.34", "24.503", "110.484", "28.647"],
        //             url:
        //                 "http://11.1.1.49:18122//warn-data/radar_img//RADAR/Z9855/20201203/Z_RADR_I_Z9855_20201203092052_P_DOR_CD_V_10_230_60.855.png"
        //         },
        //         {
        //             imageExtent: ["102.824", "23.016", "106.968", "27.16"],
        //             url:
        //                 "http://11.1.1.49:18122//warn-data/radar_img//RADAR/Z9859/20201203/Z_RADR_I_Z9859_20201203092232_P_DOR_CD_V_10_230_60.859.png"
        //         },
        //         {
        //             imageExtent: ["103.227", "25.232", "107.371", "29.376"],
        //             url:
        //                 "http://11.1.1.49:18122//warn-data/radar_img//RADAR/Z9857/20201203/Z_RADR_I_Z9857_20201203092213_P_DOR_CD_V_10_230_60.857.png"
        //         },
        //         {
        //             imageExtent: ["104.655", "24.517", "108.799", "28.661"],
        //             url:
        //                 "http://11.1.1.49:18122//warn-data/radar_img//RADAR/Z9851/20201203/Z_RADR_I_Z9851_20201203092109_P_DOR_CD_V_10_230_60.851.png"
        //         },
        //         {
        //             imageExtent: ["104.839", "25.61", "108.983", "29.754"],
        //             url:
        //                 "http://11.1.1.49:18122//warn-data/radar_img//RADAR/Z9852/20201203/Z_RADR_I_Z9852_20201203092313_P_DOR_CD_V_10_230_60.852.png"
        //         }
        //     ];
        // }, 5000);

    }
}
</script>
<style scoped>
</style>
