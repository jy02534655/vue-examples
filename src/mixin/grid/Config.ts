import { Component, Vue } from 'vue-property-decorator';
@Component({
})
export class mixinGridConfig extends Vue {
    // 列表配置不能用gridConfig配置会合并
    gridConfig: any = {
        // 列对齐方式 居中对齐
        align: "center",
        class: "bg-item ml_20",
        // 显示边框
        border: "full",
        // 鼠标移到行是否要高亮显示
        "highlight-hover-row": true,
        // 如果缓存列表页面，这样写避免切换到其他页面后再次显示布局错乱
        "auto-resize": true
    };
}
