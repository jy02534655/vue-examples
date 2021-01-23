<template>
    <div>
        <div class="bh bstart">
            同步拦截change事件:&emsp;
            <zb-switch
                v-model="value"
                :beforChange="onChange"
                :data="{ is: true }"
            ></zb-switch
            >&nbsp;通过&emsp;
            <zb-switch
                v-model="value"
                :beforChange="onChange"
                :data="{ is: false }"
            ></zb-switch
            >&nbsp;不通过
        </div>
        <br />
        <div class="bh bstart">
            异步拦截change事件:&emsp;
            <zb-switch
                v-model="value"
                :beforPromiseChange="onPromiseChange"
                :data="{ is: true }"
            ></zb-switch
            >&nbsp;通过&emsp;
            <zb-switch
                v-model="value"
                :beforPromiseChange="onPromiseChange"
                :data="{ is: false }"
            ></zb-switch
            >&nbsp;不通过
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import message from "@/utils/Message";
@Component({ name: "elementSwitch" })
export default class elementSwitch extends Vue {
    // 绑定值
    value: boolean = true;
    // 同步拦截，返回ture则通过验证
    onChange(data) {
        console.log("是否通过验证", data.is);
        return data.is;
    }
    // 异步拦截，返回resolve()则通过验证
    onPromiseChange(data) {
        message.loading("正在异步请求...");
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("是否通过验证", data.is);
                if (data.is) {
                    resolve({});
                }
                message.clear();
            }, 500);
        });
    }
}
</script>
