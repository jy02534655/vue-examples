<template>
  <count-to
    ref="countTo"
    v-bind="$attrs"
    v-on="$listeners"
    :decimals="useDecimals"
    :end-val="endVal"
  ></count-to>
</template>
<script lang="ts">
import countTo from 'vue-count-to';

/**
 * @description
 * 基于vue-count-to二次开发
 * https://www.npmjs.com/package/vue-count-to
 */
export default {
  name: 'UxCountTo',
  components: { countTo },
  props: {
    // 结束数字
    endVal: {
      type: [Number, String],
      default: 0
    },
    // 重复播放间隔时间，为0时不重复播放
    repeatTime: {
      type: Number,
      default: 0
    },
    // 显示小数点后的位数,如果不配置会根据endVal的值自动计算
    decimals: {
      type: Number
    }
  },
  computed: {
    useDecimals() {
      let decimals = this.decimals;
      if (!decimals && decimals != 0) {
        // 根据endVal动态计算显示小数点后的位数
        const list = this.endVal.toString().split('.');
        if (list.length == 2) {
          // 动态设置小数精度
          decimals = list[1].length;
        }
      }
      // console.log('computed', decimals);
      return decimals;
    }
  },
  watch: {
    endVal: {
      immediate: true,
      handler() {
        // 清除setTimeout
        this.clearTimeout();
        // 重复播放动画
        this.repeatAnimation();
      }
    }
  },
  created() {
    this.$nextTick(() => {
      // 将vue-count-to相关方法挂载到组件实例上
      const funList = ['start', 'pause', 'reset'];
      const countTo = this.$refs.countTo;
      funList.forEach((fun) => {
        this[fun] = countTo[fun];
      });
    });
  },
  destroyed() {
    // 销毁视图时清除setTimeout
    this.clearTimeout();
  },
  methods: {
    // 清除setTimeout
    clearTimeout() {
      if (this.playTime) {
        clearTimeout(this.playTime);
        this.playTime = null;
      }
    },
    // 重复播放动画
    repeatAnimation() {
      // 判断是否重复播放
      if (this.repeatTime > 0) {
        // 获取动画持续时间
        const duration = this.duration || 3000;
        this.playTime = setTimeout(() => {
          // 执行动画
          this.start();
          // 重复执行
          this.repeatAnimation();
        }, this.repeatTime + duration);
      }
    }
  }
};
</script>
