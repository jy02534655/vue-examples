
<template>
    <zb-panel-title v-bind="$attrs">
        <div
            slot="title"
            v-if="allList.length"
        >
            <el-checkbox
                :indeterminate="isIndeterminate"
                v-model="checkAll"
                @change="onCheckAllChange"
            >全选</el-checkbox>
            <el-button
                class="btn-blue ml_10"
                :disabled="!checkedList.length"
                @click="onDownBacthClick"
            >批量下载</el-button>
        </div>
        <div class="bg-item">
            <el-checkbox-group
                v-model="checkedList"
                @change="onGroupChange"
            >
                <template v-if="groupName">
                    <div
                        v-for="item in columnList"
                        :key="item.id"
                    >
                        <div>
                            <div class="tc">{{item.title}}</div>
                            <zb-img-details
                                :data="item.list"
                                :isTitle="false"
                            >
                            </zb-img-details>
                        </div>
                    </div>
                </template>
                <zb-img-details
                    v-else
                    :data="columnList"
                >
                </zb-img-details>
            </el-checkbox-group>
        </div>
    </zb-panel-title>
</template>
<script lang="ts">
import { Component, Vue, Prop, Watch } from "vue-property-decorator";
import { get, concat, compact } from "lodash";
import util from "@/utils/index";
import { mixinFile } from "@/mixin/File";
@Component({
    name: "ZbImgList",
    mixins: [mixinFile]
})
export default class ZbImgList extends Vue {
    // 数据源
    @Prop({
        default: function () {
            return [];
        }
    })
    data!: any;
    @Watch("data", { immediate: true })
    updateData(data: any) {
        const me = this as any,
            groupName = me.groupName;
        let list: any = [];
        let allList: any = [];
        if (groupName) {
            data.forEach((item: any, index: any) => {
                const itemList = me.getList(get(item, groupName), index);
                allList = concat(allList, util.getListIds(itemList));
                list.push({
                    title: me.getImageTitle(item),
                    list: itemList,
                    id: index
                });
            });
        } else {
            list = me.getList(data);
            allList = util.getListIds(list);
        }
        me.columnList = list;
        me.allList = compact(allList);
    }
    columnList: any = [];
    // 文件路径前缀
    @Prop({
        default: process.env.VUE_APP_SHOWURL
    })
    showUrl!: any;
    // 图片路径字段名称
    @Prop({
        default: "datumUrl"
    })
    imageName!: any;
    // 图片标题字段名称
    @Prop({
        default: "datumName"
    })
    imageTitle!: any;
    // 分组名称
    @Prop({
        default: ""
    })
    groupName!: string;
    // 是否全选
    checkAll: boolean = false;
    isIndeterminate: boolean = false;
    // 所有选项
    allList: any = [];
    // 当前所选项
    checkedList: any = [];
    onCheckAllChange(v: any) {
        const me = this as any;
        me.checkedList = v ? me.allList : [];
        me.isIndeterminate = false;
    }
    onGroupChange(v: any) {
        const me = this as any,
            count = v.length,
            length = me.data.length;
        me.checkAll = count === length;
        me.isIndeterminate = count > 0 && count < length;
    }

    getImageTitle(item: any) {
        return get(item, this.imageTitle);
    }
    onDownBacthClick() {
        const me = this as any,
            data = me.columnList,
            groupName = me.groupName;
        let list: any = [];
        if (groupName) {
            data.forEach((item: any) => {
                list = concat(list, me.getCheckList(item.list));
            });
        } else {
            list = me.getCheckList(data);
        }
        me.downList(list.toString());
    }
    getCheckList(data: any) {
        const me = this as any,
            checkedList = me.checkedList,
            list: any = [];
        data.forEach((item: any) => {
            if (checkedList.includes(item.id)) {
                list.push(item.realUrl);
            }
        });
        return list;
    }

    getList(data: any, baseId = 0) {
        const me = this as any,
            list: any = [],
            showUrl = me.showUrl,
            imageTitle = me.imageTitle;
        // 遍历处理数据
        data.forEach((item: any, index: any) => {
            const url = get(item, this.imageName);
            list.push({
                title: get(item, imageTitle),
                url: showUrl + url,
                realUrl: url,
                id: `${baseId}${index}`
            });
        });
        return list;
    }
}
</script>
<style scoped lang="scss">
::v-deep.el-checkbox-group {
    font-size: 16px;
}
</style>