import { Component, Vue } from 'vue-property-decorator';
@Component({
})
export class mixinGridCount extends Vue {
    // 统计数据
    countData: any = {};
    created() {
        const me = this as any
        me.getCount().then(({ data }: any) => {
            me.countData = data;
        });
    }
}
