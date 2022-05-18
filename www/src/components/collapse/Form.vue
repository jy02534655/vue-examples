<template>
  <el-form
    ref="form"
    inline
    class="form-el"
    label-position="left"
    label-width="auto"
  >
    <uxcollapse
      :collapseInRightBottom="collapseInRightBottom"
      :defaultExpand="defaultExpand"
      :alwaysFloat="alwaysFloat"
      ref="uxcollapse"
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

import { clamp } from 'lodash';

import uxcollapse from '@/components/collapse';

export default defineComponent({
  name: 'UxCollapseForm',
  components: { uxcollapse },
  props: {
    itemRightMargin: {
      type: Number,
      default: 24
    },
    itemContentWidth: {
      type: Number,
      default: 240
    },
    itemLableWidth: {
      type: Number,
      default: 68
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
    }
  },
  data() {
    return {};
  },
  setup({ itemRightMargin, itemContentWidth, itemLableWidth }) {
    const uxcollapse = ref(null);
    const { width } = useElementSize(uxcollapse);
    const itemWidth = useCssVar('--item-width', uxcollapse);
    const tableCls = ref(null);
    const length = ref(0);
    const maxItemWidth = itemRightMargin + itemContentWidth + itemLableWidth;
    debouncedWatch(
      width,
      () => {
        if (width.value > 0) {
          length.value = clamp(Math.floor(width.value / maxItemWidth), 1, 10);
        }
      },
      {
        debounce: 100
      }
    );

    watch(length, (v) => {
      console.log('length', v);
      tableCls.value = `table-column-${v}`;
    });
    const form = ref(null);
    // console.log('nextTick');
    setTimeout(() => {
      itemWidth.value = itemLableWidth + itemContentWidth + 'px';
    });
    return { uxcollapse, width, tableCls, itemWidth, form };
  }
});
</script>
<style scoped lang="scss">
@mixin table-column($length) {
  .table-column-#{$length} {
    .panel-el {
      .item-el {
        margin-right: calc(
          (100% - var(--item-width) * $length) / ($length - 1)
        );
        opacity: 1;
        @if $length > 1 {
          // 最后一列列居右
          &:nth-child(#{$length}n) {
            margin-right: 0;
          }
        }
      }
    }
  }
}

::v-deep.form-el {
  @for $i from 1 through 10 {
    @include table-column($i);
  }
  .panel-el {
    font-size: 0;
    .item-el {
      padding: 10px 0;
      opacity: 0;
    }
  }
  .el-form-item {
    margin: 0;
    .el-form-item__content {
      width: 240px;
      & > div {
        width: 100%;
      }
    }
  }
}
</style>
