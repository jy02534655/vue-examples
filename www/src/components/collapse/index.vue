<template>
  <!-- 折叠容器
       'is-collapse': isCollapse 根据isCollapse判断是否应用折叠样式
  -->
  <div
    ref="containerEl"
    class="collapse-container"
    :class="{
      'is-collapse': isCollapse,
      'collapse-right-bottom': collapseInRightBottom
    }"
  >
    <!-- 通过控制max-height来达到折叠/展开的效果 -->
    <div class="collapse-el" :class="isExpand ? 'expand' : ''">
      <!-- 利用css使折叠组始终在最右侧 -->
      <div v-show="isFloat" class="right-group box-row" :class="floatExpandCls">
        <slot name="prefix"></slot>
        <slot
          v-if="!hideCollapse && isCollapse"
          name="collapse"
          v-bind="{ isExpand }"
        >
          <el-button
            type="text"
            class="expand-btn"
            @click="isExpand = !isExpand"
          >
            {{ isExpand ? '收起' : '展开' }}
            <i
              :class="isExpand ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"
            ></i>
          </el-button>
        </slot>
        <slot name="suffix"></slot>
      </div>
      <!-- 折叠面板 -->
      <div
        ref="collapsePanel"
        class="panel-el"
        :class="{
          'box-row box-start-center': !isComputeIng && !isFloat
        }"
      >
        <slot></slot>
        <!-- 支持在子元素内容较少时跟随显示，同时在计算是否需要折叠是需要参与计算 -->
        <div
          v-show="!isFloat"
          class="slot-group"
          :class="isFloat ? 'hidden' : ''"
        >
          <div class="box-row" :class="expandCls">
            <slot name="prefix"></slot>
            <slot name="suffix"></slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { defineComponent, ref } from '@vue/composition-api';
import { useElementSize, useCssVar } from '@vueuse/core';

import { find, debounce } from 'lodash';
export default defineComponent({
  name: 'UxCollapse',
  props: {
    // 是否默认展开
    defaultExpand: {
      type: Boolean,
      default: false
    },
    // 折叠容器是否始终在右下角
    collapseInRightBottom: {
      type: Boolean,
      default: true
    },
    // 折叠组是否始终浮动
    // 当设置为false时，当子元素较少时，折叠组会跟随在子元素后面
    alwaysFloat: {
      type: Boolean,
      default: true
    },
    // 是否隐藏折叠按钮
    hideCollapse: {
      type: Boolean,
      default: false
    },
    // 浮动折叠面板class
    floatExpandCls: {
      type: String,
      default: 'box-end-center'
    },
    // 折叠面板跟随时class
    expandCls: {
      type: String,
      default: 'box-start-center'
    }
  },
  setup() {
    // 动态获取collapsePanel的宽度
    // 要监听的元素必须是ref引用的元素
    const collapsePanel = ref(null);
    const { width } = useElementSize(collapsePanel);

    // 支持js设置var变量
    // var变量设置元素位置,必须是ref引用的元素
    const containerEl = ref(null);
    const maxHeight = useCssVar('--max-height', containerEl);
    return {
      collapsePanel,
      width,
      containerEl,
      maxHeight
    };
  },
  data() {
    return {
      // 是否开启折叠/展开功能（自动计算获取）
      isCollapse: false,
      // 折叠面板是否展开（isCollapse为true时生效）
      isExpand: false,
      // 是否正在计算
      isComputeIng: false
    };
  },
  computed: {
    // 折叠面板内容是否浮动显示
    isFloat() {
      // 折叠面板内的内容本身会占据空间,所以在计算过程中需要包含进去
      if (this.isComputeIng) {
        return false;
      } else if (this.alwaysFloat) {
        return true;
      }
      // console.log('isCollapse', this.isCollapse);
      return this.isCollapse;
    }
  },

  watch: {
    width() {
      // 宽度变化时，重新计算是否开启折叠功能
      this.debouncedComputeLayout();
    },
    isExpand(v) {
      // console.log('isExpand', v);
      // 抛出事件
      this.$emit('expandchange', v);
    }
  },
  created() {
    // 创建防抖计算函数
    this.debouncedComputeLayout = debounce(() => {
      this.computeLayout();
    }, 100);
  },
  destroyed() {
    // 销毁时，取消防抖计算函数
    this.debouncedComputeLayout.cancel();
    this.debouncedComputeLayout = null;
  },
  methods: {
    /**
     * @description  计算是否开启折叠/展开功能
     */
    computeLayout() {
      // console.log("computeLayout")
      const me = this;
      // 标识正在计算
      me.isComputeIng = true;
      me.$nextTick(() => {
        // 获取容器dom
        const el = me.$el;
        if (el) {
          // 获取折叠面对dom
          const collapsePanel = me.$refs.collapsePanel;
          const children = collapsePanel.children;
          // 如果折叠面板有子元素
          if (children.length) {
            me.computeMaxHeight(children);
            // 获取第一个元素的offsetTop
            const firstOffsetTop = collapsePanel.firstChild.offsetTop;
            // 获取下一行第一个元素
            const nextRowChild = find(children, (item) => {
              // 最后一项可能是折叠面板，面板无额外内容，所以需要判断一下有没有宽度
              if (item.clientWidth) {
                return item.offsetTop > firstOffsetTop;
              }
              return false;
            });
            // console.log(children);
            // 如果找不到下一行第一个元素，说明无需折叠
            me.isCollapse = !!nextRowChild;
            // 设置默认展开状态
            me.isExpand = me.defaultExpand;
          }
          // 标识计算完成
          me.isComputeIng = false;
        }
      });
    },
    /**
     * @description 计算单子元素的高度
     * @param children 子元素dom集合
     * @return {*}
     */
    computeMaxHeight([item]) {
      const me = this;
      if (!me.maxHeight) {
        // clientHeight 会被四舍五入，影响布局
        me.maxHeight = item.getBoundingClientRect().height + 'px';
      }
    }
  }
});
</script>
<style scoped lang="scss">
@import '~@/assets/sass/all.scss';

// 开启折叠/展开功能后容器样式
.is-collapse {
  // flex布局高度计算才能使用百分百
  display: flex;
}

.collapse-right-bottom {
  .collapse-el {
    // 伪类动态设置高度实现将折叠组挤到最下方的效果
    &::before {
      content: '';
      height: calc(100% - var(--max-height));
      float: right;
    }
  }
}

// 折叠容器
::v-deep.collapse-container {
  // --max-height: none;
  width: 100%;

  .collapse-el {
    width: 100%;
    overflow: hidden;
    // 通过设置最大高度来实现折叠时只显示一行的效果
    max-height: var(--max-height);

    &.expand {
      // 展开状态取消最大高度限制,实现展开效果
      max-height: none;
    }
  }

  .right-group {
    height: var(--max-height);
    // 保证折叠组始终在最右方
    float: right;
    clear: both;
  }
}
.slot-group {
  // 和子元素等高，保证动态计算结果正常
  height: var(--max-height);
  display: inline-block;
  & > div {
    //  嵌套一层使用盒模型布局保证正常显示
    height: 100%;
  }
  &.hidden {
    // 折叠面板内的内容本身会占据空间,所以在计算过程中需要包含进去，为了不影响显示效果，同时还能动态计算。用visibility: hidden;隐藏
    visibility: hidden;
  }
}
// 面板默认布局
::v-deep.panel-el {
  .item-el {
    display: inline-block;
  }
}
</style>
