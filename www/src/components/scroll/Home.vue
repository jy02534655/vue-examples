<template>
  <div
    :class="[
      'scrollView__nav-wrap',
      isVertical ? 'vertical' : 'horizontal',
      isScrollable ? 'is-scrollable' : ''
    ]"
  >
    <span
      v-if="isScrollable"
      :class="[
        'scrollView__nav-prev scrollView__nav-btn',
        scrollable.prev ? '' : 'is-disabled'
      ]"
      @click="scrollPrev"
    >
      <i class="el-icon-arrow-left el-icon"></i>
    </span>
    <span
      v-if="isScrollable"
      :class="[
        'scrollView__nav-next scrollView__nav-btn',
        scrollable.next ? '' : 'is-disabled'
      ]"
      @click="scrollNext"
    >
      <i class="el-icon-arrow-right el-icon"></i>
    </span>
    <div ref="navScroll" class="scrollView__nav-scroll">
      <div ref="nav" class="scrollView__nav" :style="navStyle">
        <slot></slot>
      </div>
    </div>
  </div>
</template>
<script>
// 资料来源https://www.bbsmax.com/A/x9J2YlRjz6/
// 搬运代码引入解决ie兼容问题
import { addResizeListener, removeResizeListener } from './resizeEvent';
export default {
  name: 'UxScroll',
  props: {
    // 是否竖向滚动
    isVertical: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      isScrollable: true,
      scrollable: { prev: 0, next: 0 },
      navOffset: 0
    };
  },

  computed: {
    navStyle() {
      // 根据滚动方向来确定滚动方法
      const direction = this.isVertical ? 'Y' : 'X';
      return {
        transform: `translate${direction}(-${this.navOffset}px)`
      };
    }
  },

  updated() {
    this.update();
  },

  mounted() {
    const me = this;
    addResizeListener(me.$el, me.update);
    // console.log('mounted');
    me.$nextTick(function () {
      me.$emit('init');
    });
  },

  beforeDestroy() {
    if (this.$el && this.update) {
      removeResizeListener(this.$el, this.update);
    }
  },

  methods: {
    // 获取每次滚动距离
    getContainerSize() {
      return this.getSize('navScroll');
    },
    getNavSize() {
      return this.getSize('nav');
    },
    // 获取滚动数据
    getSize(refsName) {
      // 是否竖向滚动
      const isVertical = this.isVertical,
        // 获取滚动容器
        scroll = this.$refs[refsName];
      // 根据滚动方向来获取滚动数据
      return isVertical ? scroll.offsetHeight : scroll.offsetWidth;
    },
    getItemSize(item) {
      // 根据滚动方向来获取数据
      return this.isVertical ? item.height : item.width;
    },
    getItemBegin(item) {
      // 根据滚动方向来获取数据
      return this.isVertical ? item.top : item.left;
    },
    getItemEnd(item) {
      // 根据滚动方向来获取数据
      return this.isVertical ? item.bottom : item.right;
    },
    // 滚动到上一个元素
    scrollPrev() {
      // 获取每次滚动距离
      const containerSize = this.getContainerSize(),
        // 获取当前滚动位置
        currentOffset = this.navOffset;

      if (!currentOffset) return;

      // 获取新的滚动位置
      const newOffset =
        currentOffset > containerSize ? currentOffset - containerSize : 0;
      // 设置新的滚动位置
      this.navOffset = newOffset;
    },
    // 滚动到下一个元素
    scrollNext() {
      const me = this,
        navSize = me.getNavSize(),
        containerSize = me.getContainerSize(),
        // 获取当前滚动位置
        currentOffset = me.navOffset;
      if (navSize - currentOffset <= containerSize) return;
      // 获取新的滚动位置
      const newOffset =
        navSize - currentOffset > containerSize * 2
          ? currentOffset + containerSize
          : navSize - containerSize;
      // 设置新的滚动位置
      this.navOffset = newOffset;
    },
    // 滚动到激活元素
    scrollToActiveTab() {
      const me = this;
      if (!me.isScrollable) return;
      // 获取被选中元素
      const activeTab = me.$el.querySelector('.is-active');
      if (!activeTab) return;
      // 获取滚动容器
      const navScroll = me.$refs.navScroll,
        // 获取选中元素位置
        activeTabBounding = activeTab.getBoundingClientRect(),
        // 获取滚动元素位置
        navScrollBounding = navScroll.getBoundingClientRect(),
        // 获取最大偏移量
        maxOffset = me.getNavSize() - me.getItemSize(navScrollBounding),
        // 获取当前偏移量
        currentOffset = me.navOffset;
      let newOffset = currentOffset;
      // 获取选中元素起始位置
      const activeTabBoundingBegin = me.getItemBegin(activeTabBounding),
        // 获取选中元素结束位置
        activeTabBoundingEnd = me.getItemEnd(activeTabBounding),
        // 获取容器开始位置
        navScrollBoundingBegin = me.getItemBegin(navScrollBounding),
        // 获取容器结束位置
        navScrollBoundingEnd = me.getItemEnd(navScrollBounding);
      // 获取新的滚动位置
      if (activeTabBoundingBegin < navScrollBoundingBegin) {
        newOffset =
          currentOffset - (navScrollBoundingBegin - activeTabBoundingBegin);
      }
      if (activeTabBoundingEnd > navScrollBoundingEnd) {
        newOffset = currentOffset + activeTabBoundingEnd - navScrollBoundingEnd;
      }
      newOffset = Math.max(newOffset, 0);
      // 设置新的滚动位置
      me.navOffset = Math.min(newOffset, maxOffset);
    },
    update() {
      if (!this.$refs.nav) return;
      const me = this,
        // 获取容器总长
        navSize = me.getNavSize(),
        containerSize = me.getContainerSize(),
        currentOffset = me.navOffset;
      this.height = me.$refs.nav.offsetHeight;
      if (containerSize < navSize) {
        const currentOffset = me.navOffset;
        me.scrollable.prev = currentOffset;
        me.scrollable.next = currentOffset + containerSize < navSize;
        if (navSize - currentOffset < containerSize) {
          me.navOffset = navSize - containerSize;
        }
        me.isScrollable = true;
      } else {
        me.isScrollable = false;
        if (currentOffset > 0) {
          me.navOffset = 0;
        }
      }
      me.isChange = !me.isChange;
    }
  }
};
</script>

<style lang="scss" scoped>
.scrollView__nav-wrap {
  position: relative;
  &:after {
    display: none;
  }

  // 有滚动条时
  &.is-scrollable {
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    // 横向滚动
    &.horizontal {
      // 留出方向按钮位置
      padding: 0 20px;
      // 上一页方向位置
      .scrollView__nav-prev {
        left: 0;
      }
      // 下一页方向位置
      .scrollView__nav-next {
        right: 0;
      }
    }
    // 竖向滚动
    &.vertical {
      // 留出方向按钮位置
      padding: 20px 0;
      // 上一页方向位置
      .scrollView__nav-prev {
        top: 0;
      }
      // 下一页方向位置
      .scrollView__nav-next {
        bottom: 0;
      }
    }
  }
  // 滚动容器
  .scrollView__nav-scroll {
    overflow: hidden;
  }
  // 横向滚动
  &.horizontal {
    .scrollView__nav-scroll {
      width: 100%;
    }
    .scrollView__nav {
      float: left;
    }
    .scrollView__nav-btn {
      @include box-display(row);
      @include box-align(center, center);
      width: 20px;
      height: 100%;
    }
  }
  // 竖向滚动
  &.vertical {
    .scrollView__nav-scroll {
      height: 100%;
    }
    .scrollView__nav-btn {
      width: 100%;
      height: 20px;
      .el-icon {
        transform: rotate(90deg);
      }
    }
  }

  .scrollView__nav {
    white-space: nowrap;
    position: relative;
    transition: transform 0.3s, -webkit-transform 0.3s;
    z-index: 2;
  }

  .scrollView__nav-btn {
    position: absolute;
    cursor: pointer;
    font-size: 12px;
    color: #fff;
    text-align: center;
    &.is-disabled {
      display: none;
    }
    &:hover {
      color: mix(#000, #fff, 10%);
    }
  }
}
</style>
