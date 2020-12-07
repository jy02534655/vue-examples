<template>
    <div class="h_100 container">
        <antvMapC
            class="h_100"
            :data="data"
            :colors="map.colors"
        >
        </antvMapC>
        <div class="legend-container">
            <div
                v-for="(item,index) in legendData"
                :key="index"
                class="bh bstart"
            >
                <div
                    :style="{
                       backgroundColor:`${item.color}`
                    }"
                    class="color-el"
                ></div>
                <div class="text">{{item.name}}</div>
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
        colors: function ({ value }: any) {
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
    created() {
        // jsonStore.getGeo('100000').then((geo: any) => {
        //     console.log(geo);
        //     this.geoData = geo
        // });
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
