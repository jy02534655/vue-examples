<template>
  <el-form
    ref="form"
    inline
    v-bind="$attrs"
    class="form-el"
    :label-width="labelWidth"
    v-on="$listeners"
  >
    <uxcollapse
      ref="uxcollapse"
      float-expand-cls="box-end-start"
      expand-cls="box-start"
      :hide-collapse="hideCollapse"
      :collapse-in-right-bottom="collapseInRightBottom"
      :default-expand="defaultExpand"
      :always-float="alwaysFloat"
      :class="tableCls"
    >
      <template v-for="(index, name) in $slots" :slot="name">
        <slot :name="name" />
      </template>
    </uxcollapse>
  </el-form>
</template>
<script>
import { watch, ref, defineComponent } from '@vue/composition-api';
import { useElementSize, debouncedWatch, useCssVar } from '@vueuse/core';

import { clamp, max, forEach } from 'lodash';

import uxcollapse from '@/components/collapse';

export default defineComponent({
  name: 'UxCollapseForm',
  components: { uxcollapse },
  props: {
    // 表单元素最小右边距（用于布局计算，如非必要请勿调整）
    itemRightMargin: {
      type: Number,
      default: 24
    },
    // 表单元素输入框宽度（用于布局计算，如非必要请勿调整,注意这里宽度和css的宽度必须是一样的）
    itemContentWidth: {
      type: Number,
      default: 240
    },
    // 表单元素lable宽度（用于布局计算，默认自动计算，如非必要请勿调整)
    itemLableWidth: {
      type: Number,
      default: 0
    },
    // 是否默认展开
    defaultExpand: {
      type: Boolean,
      default: true
    },
    // 折叠容器是否始终在右下角
    collapseInRightBottom: {
      type: Boolean,
      default: true
    },
    // 折叠组是否始终浮动
    // 当设置为false时，如果折叠功能关闭，折叠组会跟随在子元素后面
    alwaysFloat: {
      type: Boolean,
      default: false
    },
    // 是否隐藏折叠按钮
    hideCollapse: {
      type: Boolean,
      default: true
    }
  },
  setup({ itemRightMargin, itemContentWidth, itemLableWidth }, { refs }) {
    // 动态获取折叠容器的宽度
    // 要监听的元素必须是ref引用的元素
    const uxcollapse = ref(null);
    const { width } = useElementSize(uxcollapse);

    // 表单应用的css样式,布局是动态计算的
    const tableCls = ref(null);
    // 每行最多展示几个表单元素
    const length = ref(0);

    // 表单元素宽度var变量，用于实现两端对齐布局
    const itemWidth = useCssVar('--item-width', uxcollapse);
    // 单个表单子元素的最小宽度，用于计算每行显示几个表单元素
    let minItemWidth;
    // 表单元素lable宽度
    const labelWidth = ref(null);

    /**
     * @description 计算表单子元素labelWidth和最小宽度等
     */
    const computeWidth = () => {
      // 计算一次就可以了
      if (!labelWidth.value) {
        let width = itemLableWidth;
        if (!width) {
          // 获取表单dom
          const formEl = refs.form.$el;
          // 查找表单所有的子组件的文本集合
          const list = formEl.getElementsByClassName('el-form-item__label');
          const widthList = [];
          // 获取文本宽度集合
          forEach(list, (item) => {
            widthList.push(item.clientWidth);
          });
          // 获取最大文本宽度
          const maxNum = max(widthList);
          if (maxNum > 0) {
            // 设置文本宽度
            width = maxNum + 1;
          }
        }
        // 设置单个表单子元素的最小宽度
        minItemWidth = itemRightMargin + itemContentWidth + width;
        // 设置表单元素lable宽度
        labelWidth.value = width + 'px';
        // 设置表单元素宽度var变量
        itemWidth.value = width + itemContentWidth + 'px';
      }
    };

    /**
     * @description 防抖监听宽度变化
     */
    debouncedWatch(
      width,
      () => {
        if (width.value > 0) {
          // 计算表单子元素labelWidth和最小宽度
          computeWidth();
          // console.log('minItemWidth', minItemWidth);
          // 根据容器宽度和表单元素的最小宽度计算每行最多展示几个表单元素
          length.value = clamp(Math.floor(width.value / minItemWidth), 1, 10);
        }
      },
      {
        debounce: 100
      }
    );

    // 监听length变化，这样写是为了避免重复触发
    watch(length, (v) => {
      // console.log('length', v);
      // 设置样式
      tableCls.value = `table-column-${v}`;
    });

    return { uxcollapse, width, tableCls, itemWidth, labelWidth };
  },
  created() {
    this.$nextTick(() => {
      // 将form相关方法挂载到组件实例上
      const funList = [
        'validate',
        'validateField',
        'resetFields',
        'clearValidate'
      ];
      const form = this.$refs.form;
      funList.forEach((fun) => {
        this[fun] = form[fun];
      });
    });
  }
});
</script>
<style scoped lang="scss">
@mixin table-column($length) {
  .table-column-#{$length} {
    .panel-el {
      .item-el {
        // 这样可以保证生成的是两端对齐布局
        // 盒模型无法实现折叠面板始终在右下角效果
        margin-right: calc(
          (100% - var(--item-width) * #{$length}) / (#{$length} - 1)
        );
        // 布局计算完毕后再显示表单，提升交互体验
        opacity: 1;
        @if $length > 1 {
          // 最后一列没有外边距，保证居右
          &:nth-child(#{$length}n) {
            margin-right: 0;
          }
        }
      }
    }
  }
}

::v-deep.form-el {
  // 批量生成布局
  @for $i from 1 through 10 {
    @include table-column($i);
  }
  .panel-el {
    // 清除 display: inline-block; 造成的间隙
    font-size: 0;
    .item-el {
      // 上下内边距一致才能保证折叠面板位置正确，这里为了显示验证结果没有这样做，折叠面板样式需要二次修正
      padding-bottom: 24px;
      // padding: 12px 0;
      // 布局计算完成前隐藏表单，提升交互体验
      opacity: 0;
    }
  }
  .el-form-item {
    // margin为0，避免折叠组件计算错误
    margin: 0;
    // 控制表单元素输入框宽度
    .el-form-item__content {
      // 注意这里宽度和itemContentWidth的宽度必须是一样的
      width: 240px;
      & > div {
        width: 100%;
      }
    }
  }
  // 确保折叠面板居中，这里需要根据ui自行调整
  .right-group {
    padding-top: 2px;
    height: calc(var(--max-height) - 2px);
  }
  // 确保折叠面板居中，这里需要根据ui自行调整
  .slot-group {
    & > div {
      padding-top: 2px;
      height: calc(100% - 2px);
    }
  }
}
</style>
