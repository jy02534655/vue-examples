<template>
  <div class="bpmn-container pointer"></div>
</template>
<script>
import BpmnModeler from 'bpmn-js/lib/Viewer';
import ZoomScrollModule from 'diagram-js/lib/navigation/zoomscroll';
import { query as domQuery } from 'min-dom';
import { append as svgAppend, create as svgCreate } from 'tiny-svg';
export default {
  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  data() {
    return {
      bpmn: null
    };
  },
  watch: {
    data: {
      immediate: true,
      /**
       * @description
       * @param xml xml字符串
       * @param highlight 高亮id集合
       * @param activate 激活id集合
       * @return {*}
       */
      handler({ xml, highlight = [], activate = [] }) {
        this.$nextTick(() => {
          if (xml) {
            const bpmn = this.bpmn,
              canvas = bpmn.get('canvas');
            // 加载xml数据
            bpmn.importXML(xml).then(() => {
              // 遍历需要高亮的线条
              highlight.forEach((item) => {
                canvas.addMarker(item, 'highlightLine');
              });
              // 遍历需要激活的元素
              activate.forEach((item) => {
                canvas.addMarker(item, 'activate');
              });
              // 让图能自适应屏幕
              canvas.zoom('fit-viewport', 'auto');
              this.addMarker();
            });
          }
        });
      }
    }
  },
  /**
   * @description
   */
  mounted() {
    // 初始化图表
    this.initBpmn();
    // 监听resize
    window.addEventListener('resize', this.resize);
  },
  /**
   * 视图销毁时
   * @description
   */
  destroyed() {
    // 移除监听
    window.removeEventListener('resize', this.resize);
  },
  methods: {
    // resize时重绘视图
    resize() {
      this.$nextTick(() => {
        const bpmn = this.getBpmnt(),
          canvas = bpmn.get('canvas');
        // 调整画布全屏并居中
        canvas.zoom('fit-viewport');
        // 这种写法能保显示正常
        this.$nextTick(() => {
          // 调整画布全屏并居中
          canvas.zoom('fit-viewport', 'auto');
        });
      });
    },
    // 获取bpmn对象
    getBpmnt() {
      return this.bpmn;
    },
    initBpmn() {
      const bpmn = new BpmnModeler({
        // 支持滚轮滚动和ctrl键放大缩小
        additionalModules: [ZoomScrollModule],
        container: this.$el
      });
      this.bpmn = bpmn;
    },
    /**
     * @description 添加一个线条箭头path
     * 参考资料 https://juejin.cn/post/7088689398480535559
     * @return {*}
     */
    addMarker() {
      // 判断是否已经添加指定箭头
      if (!domQuery('#sequenceflow-arrow-normal')) {
        // 创建一个marker
        const marker = svgCreate('marker', {
          id: 'sequenceflow-arrow-normal',
          viewBox: '0 0 20 20',
          refX: '11',
          refY: '10',
          markerWidth: '10',
          markerHeight: '10',
          orient: 'auto'
        });

        // 创建一个path
        const path = svgCreate('path', {
          d: 'M 1 5 L 11 10 L 1 15 Z',
          style:
            ' stroke-width: 1px; stroke-linecap: round; stroke-dasharray: 10000, 1; stroke: #cccccc;fill:#ccc;'
        });
        // 查找defs元素
        const defs = domQuery('defs');
        // 添加path到marker
        svgAppend(marker, path);
        // 添加marker到defs
        svgAppend(defs, marker);
      }
    }
  }
};
</script>
<style scoped lang="scss">
.bpmn-container {
  height: 100%;
}
::v-deep .bjs-container {
  // 隐藏自带logo
  .djs-search-container,
  .bjs-powered-by {
    display: none;
  }
  // 形状样式
  .djs-shape {
    .djs-visual > :nth-child(1) {
      // 边线宽度为1
      stroke-width: 1px !important;
      fill: transparent !important;
      // 边线
      stroke: #475ffd !important;
    }
    .djs-label {
      // 文学颜色
      fill: #333 !important;
    }
    // 高亮激活样式
    &.activate {
      .djs-visual > :nth-child(1) {
        // 填充背景
        fill: #d8ddff !important;
      }
    }
  }

  // 线
  .djs-connection {
    .djs-visual > :nth-child(1) {
      // 颜色
      stroke: #475ffd !important;
    }
    &.highlightLine {
      & .djs-visual > :nth-child(1) {
        stroke: red !important;
        // 高亮线条箭头样式
        marker-end: url(#sequenceflow-arrow-normal) !important;
      }
      // 默认箭头颜色
      marker {
        & > :nth-child(1) {
          fill: red !important;
          stroke: red !important;
        }
      }
    }
  }

  // 默认箭头颜色
  marker {
    & > :nth-child(1) {
      fill: #475ffd !important;
      stroke: #475ffd !important;
    }
  }

  // 自定义高亮线条箭头
  marker#sequenceflow-arrow-normal {
    & > :nth-child(1) {
      fill: red !important;
      stroke: red !important;
    }
  }
}
</style>
