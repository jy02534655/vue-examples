import { Component, Vue, Watch } from 'vue-property-decorator';
import { circular as circularPolygon } from 'ol/geom/Polygon';
import Feature from 'ol/Feature';
import { isEmpty } from "lodash";

@Component({
})
export class mixinModify extends Vue {
    modify: any = {
    }
    modifycenter: any = [107, 27]
    @Watch('modifycenter', { immediate: true })
    updateModifycenter(v: any) {
        const me = this as any;
        if (!isEmpty(v)) {
            me.$nextTick(() => {
                me.addModify(v);
            });
        }
    }
    addModify(v: any) {
        const me = this as any;
        me.addLayer({
            name: 'modifyLayer',
            style: {
                stroke: {
                    color: "red",
                    // 虚线
                    lineDash: [6, 6],
                    width: 0.8
                }
            }
        });
        // 画10公里范围的禁射区，从圆心开始每隔1公里画一个圆
        for (var i = 10000; i <= 100000; i += 10000) {
            const circle = circularPolygon(v, i, 360);
            me.addFeature('modifyLayer', new Feature(circle));
        }
    }
}
