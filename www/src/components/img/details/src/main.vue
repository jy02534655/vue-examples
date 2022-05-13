<template>
    <div class="bwrap">
        <el-card
            class="m_5"
            v-for="item in data"
            :data="item"
            :key="item.id"
        >
            <div
                slot="header"
                v-if="isTitle"
            >
                {{item.title}}
            </div>
            <div
                :style="{ backgroundImage: `url(${item.url})` }"
                class="image bg-contain"
                @click="onFileClick(item.url)"
            ></div>
            <div class="bh bbetween">
                <el-checkbox
                    :key="item.id"
                    :label="item.id"
                ></el-checkbox>
                <el-button
                    class="btn-site"
                    @click="downFile(item.url)"
                >下载</el-button>
            </div>
        </el-card>
        <div v-if="!data.length">暂无数据</div>
    </div>
</template>
<script lang="ts">
import { Component, Vue, Prop } from "vue-property-decorator";
import { mixinFile } from "@/mixin/File";
@Component({
    name: "ZbImgDetails",
    mixins: [mixinFile]
})
export default class ZbImgDetails extends Vue {
    // 数据源
    @Prop({
        default: true
    })
    isTitle!: boolean;
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;
}
</script>
<style scoped lang="scss">
::v-deep .el-checkbox__label {
    display: none;
}
.image {
    width: 200px;
    height: 200px;
}
</style>