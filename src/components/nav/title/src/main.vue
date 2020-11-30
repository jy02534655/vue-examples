
<template>
    <div class="panel-title bh bbetween">
        {{title}}
        <el-button class="btn-site" @click="onCloseClick">
            <i class="el-icon-close"></i>
        </el-button>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop, Emit } from "vue-property-decorator";
@Component({
    name: "ZbNavTitle"
})
export default class ZbBtnGroup extends Vue {
    @Prop({ default: '' }) title!: string;
    // 触发closeClick事件
    @Emit("closeClick") closeClick() {}
    onCloseClick() {
        this.closeClick();
    }
}
</script>
<style scoped lang="scss">
.panel-title {
    color: $default-color;
    font-size: 16px;
    font-weight: bold;
    padding-bottom: 16px;
}
</style>