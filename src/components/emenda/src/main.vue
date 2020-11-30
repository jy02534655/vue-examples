<template>
    <div class="zb-emenda-box">
        <template v-for="(row,index) in baseList">
            <div class="container bh bc" :key="row.id">
                <div class="bh bwrap add-block b1">
                    <slot :row="row" :_index="index">默认内容</slot>
                </div>
                <div  class="ctrl-lan" v-if="!isInfo">
                    <slot name="tools" :row="row" :_index="index">
                        <div>
                            <el-button :disabled="increamDisable" icon="el-icon-plus" type="primary" @click="incream" circle></el-button>
                            <el-button :disabled="baseList.length <= 1" icon="el-icon-minus" type="primary" @click="reduce(row,index)" circle></el-button>
                        </div>
                    </slot>
                </div>
            </div>
        </template>
    </div>
</template>
<script lang="ts">
import { Component, Prop, Vue } from "vue-property-decorator";
import { cloneDeep } from "lodash";
@Component({
    name: "ZbEmenda"
})
export default class ZbEmenda extends Vue {
    // 供操作的数组
    @Prop({ required: true }) baseList!: [any];
    // 所属表单的ref
    @Prop() belongToRef!: any;
    // 供操作的数组外部的名称
    @Prop() baseListName!: string;
    // 编辑状态
    @Prop({ default: true }) isEdit!: boolean;
    // 详情状态
    @Prop({ default: false }) isInfo!: boolean;
    // 增加按钮 disable条件
    @Prop({ default: false }) increamDisable!:boolean;
    itemTemp: any = {};
    created() {
        // 为了只克隆第一项的数据结构，但不需要值
        this.itemTemp = this.cloneStructure(this.baseList[0]);
    }
    get itemTempKeys() {
        return Object.keys(this.itemTemp);
    }

    async incream() {
        if (this.belongToRef && this.baseListName) {
            const res:any = await this.checkItem();
            if (res !== -1) {
                this.$message.warning(`请先完善第${res + 1}项的内容`);
                return
            }
        }

        this.baseList.push(cloneDeep(this.itemTemp));
        this.$emit("afterIncream");
    }

    reduce(row: any, index: number) {
        if (this.baseList.length <= 1) {
            this.$message.warning("至少保留1条数据");
            return;
        }
        this.$confirm(`你将删除该项内容，是否继续？`, "提示", {
            type: "warning"
        }).then(() => {
            this.baseList.splice(index, 1);
            this.$emit("afterReduce");
        });
    }

    /** *
     * 通常情况下不会传入值为函数等复杂的对象，
     * 因此只需要做简单的处理
     */
    cloneStructure(base: any) {
        const target = cloneDeep(base);
        for (const key in target) {
            if (typeof target[key] === "object") {
                target[key] = this.cloneStructure(target[key]);
            } else {
                target[key] = "";
            }
        }
        return target;
    }

    checkFields(index:number) {
        const fields = [];
        for (const key in this.itemTemp) {
            fields.push(`${this.baseListName}.${index}.${key}`);
        }
        return fields;
    }
    // 检查内容是否完善
    checkItem() {
        return new Promise((resolve) => {
            for (let k = 0; k < this.baseList.length; k++) {
                console.log(k);
                this.belongToRef.validateField(
                    this.checkFields(k),
                    (err: any) => {
                        if (err) {
                            // checks.push(err);
                            resolve(k);
                        }
                    }
                );
            }
            resolve(-1);
        });
    }
}
</script>
<style scoped lang='scss'>
.zb-emenda-box {
    width: 100%;
    .container {
        padding-bottom: 10px;
        width: 100%;
    }
}
.add-block {
    // width: 100%;
    background: rgba(238, 238, 238, 0.527);
    padding-right: 20px;
}
.ctrl-lan {
    // border-top: 1px dashed blue;
    // background: cadetblue;
}
</style>
