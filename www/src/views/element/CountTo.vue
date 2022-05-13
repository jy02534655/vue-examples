<template>
  <div>
    基础用法
    <uxCountTo :endVal="1000.21"></uxCountTo>
    <br />
    设置显示小数点后的位数
    <uxCountTo :endVal="78896789.11" :decimals="1"></uxCountTo>
    <br />
    重复播放
    <uxCountTo
      :endVal="2322.11"
      :repeatTime="5000"
      :decimals="0"
      @mountedCallback="mountedCallback"
    ></uxCountTo>
  </div>
</template>
<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import uxCountTo from '@/components/countTo/index.vue';
@Component({ name: 'elementCountTo', components: { uxCountTo } })
export default class elementCountTo extends Vue {
  mountedCallback() {
    console.log('mountedCallback');
  }
}
</script>
