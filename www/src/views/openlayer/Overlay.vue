<template>
    <!--
    ref="map"
    class="h_100" 高度100%
    :geoCode="map.geoCode" 行政区划编码 geoCode/layers必须配置一个
    -->
    <div class="h_100 map-container c-warning">
        <div class="tip">单击地图任意位置出现覆盖物提示</div>
        <zbMapOpenlayers ref="map" class="h_100" :geoCode="map.geoCode">
        </zbMapOpenlayers>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
// 引入地图组件
import zbMapOpenlayers from "@/components/map/openlayer/main.vue";
@Component({ name: "OpenlayerOverlay", components: { zbMapOpenlayers } })
export default class OpenlayerOverlay extends Vue {
    map: any = {
        geoCode: "520000"
    };

    created() {
        const me = this as any;
        // 等待视图绘制完毕
        me.$nextTick(() => {
            // 获取地图组件
            const openlayer = me.$refs.map,
                // 获取map对象
                map = openlayer.getMap();
            // 添加一个覆盖物
            openlayer.addElementOverlay(
                {
                    // 覆盖物提示位置
                    positioning: "bottom-center",
                    // 覆盖物偏移值
                    offset: [0, -15]
                },
                {
                    // 自定义数据
                    // 覆盖物标识名称
                    overlayName: "clickOverlay"
                },
                {
                    // 覆盖物html元素样式
                    className: "c-green"
                }
            );
            // 监听map单击事件
            map.on("click", function (evt: any) {
                // 根据覆盖物标识名称获取到覆盖物
                const overlay = openlayer.getOverlayByName("clickOverlay"),
                    // 当前点击位置坐标
                    coordinate = evt.coordinate;
                // 设值覆盖物坐标
                overlay.setPosition(coordinate);
                // 通过覆盖物标识名称设值内容
                // 注意在这里覆盖物标识名称必须是唯一的
                openlayer.setOverlayElementHtml(
                    "clickOverlay",
                    `你点击的位置是<br/>${coordinate[0].toFixed(
                        2
                    )},${coordinate[1].toFixed(2)}`
                );
            });
        });
    }
}
</script>
<style scoped lang="scss">
.map-container {
    position: relative;
    .tip {
        position: absolute;
        top: 0;
        left: 100px;
    }
}
</style>
