import { Component, Vue } from 'vue-property-decorator';
@Component({
})
export class mixinViewTime extends Vue {
    // 不能小于当天
    pickerOptions: any = {
        disabledDate: function (v: any) {
            const date = new Date();
            date.setDate(date.getDate() - 1);
            return v < date;
        }
    }
    // 不能大于当天
    pickerBeforOptions: any = {
        disabledDate: function (v: any) {
            const date = new Date();
            date.setDate(date.getDate());
            return v > date;
        }
    }
}
