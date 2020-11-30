<template>
    <div class="dividing-box">
        <div class="dividing-line"></div>
    </div>
</template>
<script lang='ts'>
import { Component, Vue } from "vue-property-decorator";
import { Action } from "vuex-class";
@Component({
    name: "ZbDividing"
})
export default class ZbDividing extends Vue {}
</script>

<style lang="scss" scoped>
.dividing{
    &-box{
        padding: 10px 0;
    }
    &-line {
        width: 100%;
        background: #eaeaea;
        height: 10px;
        border-radius: 10px;
    }
}
</style>