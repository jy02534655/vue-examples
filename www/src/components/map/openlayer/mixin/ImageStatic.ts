import { Component, Vue, Prop, Watch } from 'vue-property-decorator';
import { defaults } from "lodash"
import { getDataByConfig, isEmpty } from "@/components/util";
@Component({
})
export class mixinImageStatic extends Vue {
    // 静态底图数据
    @Prop()
    imageStaticData!: any;
    // 监听数据
    @Watch("imageStaticData", { immediate: true })
    updatedImageStaticData(v: any) {
        const me = this as any;
        me.$nextTick(() => {
            // 添加前移除所有图层
            me.clearImageStaticlayers();
            if (!isEmpty(v)) {
                me.addImageStaticlayers(v);
            }
        });
    }

    // 静态底图图层配置
    @Prop()
    readonly imageStatic!: Object;
    // 默认配置
    defaultImageStatic: any = {
        zIndex: 6,
        opacity: 0.7,
        // 字段映射配置
        // 对应imageStaticData中的数据，任何一字段没值都不会显示
        fieldConfig: {
            imageExtent: "imageExtent",
            url: "url"
        }
    }
    // 最终配置
    get finalImageStatic() {
        return defaults(this.imageStatic, this.defaultImageStatic);
    }
    /**
     * 根据图片数据添加静态底图层
     *
     * @param {*} v 图片数据
     * @memberof mixinImage
     */
    addImageStaticlayers(v: any) {
        const me = this as any,
            { fieldConfig, ...params } = me.finalImageStatic;
        v.forEach((source: any) => {
            source = getDataByConfig(source, fieldConfig);
            // 关闭图像平滑(解决雷达图显示模糊问题)
            source.imageSmoothing = false;
            me.addLayer({ name: 'imageStatic', layerType: "ImageStatic", source, ...params }, true);
        })
    }
    /**
     * 清除所有静态底图层
     *
     * @memberof mixinImageStatic
     */
    clearImageStaticlayers() {
        const me = this as any;
        me.removeLayerByName('imageStatic');
    }
}
