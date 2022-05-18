export default [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login.vue'),
    // 不在tab导航中显示
    // 因为调整了逻辑，这里不配置这个也不会在tab导航中显示
    hidden: true,
    meta: {
      noAuth: true
    }
  },
  {
    path: '/RetrievePass',
    name: 'RetrievePass',
    component: () => import('@/views/RetrievePass.vue'),
    hidden: true,
    meta: {
      noAuth: true
    }
  },
  {
    path: '/',
    name: 'main',
    // 默认跳转首页
    redirect: '/index',
    component: () => import('@/layout/main/Home.vue'),
    meta: {
      noAuth: true
    },
    children: [
      {
        // 刷新页面
        name: 'Refresh',
        path: '/Refresh',
        // 隐藏不在tab标签中显示
        hidden: true,
        component: () => import('@/views/Refresh.vue')
      },
      {
        path: 'index',
        name: 'index',
        meta: { cache: true, title: '首页', noAuth: true },
        component: () => import('@/views/welcome/Home.vue')
      },
      {
        path: 'OpenlayerBase',
        name: 'OpenlayerBase',
        meta: { cache: true, title: '基础底图', noAuth: true },
        component: () => import('@/views/openlayer/Base.vue')
      },
      {
        path: 'OpenlayerGeo',
        name: 'OpenlayerGeo',
        meta: { cache: true, title: '行政区划', noAuth: true },
        component: () => import('@/views/openlayer/Geo.vue')
      },
      {
        path: 'OpenlayerDraw',
        name: 'OpenlayerDraw',
        meta: { cache: true, title: '绘制插件', noAuth: true },
        component: () => import('@/views/openlayer/Draw.vue')
      },
      {
        path: 'OpenlayerModify',
        name: 'OpenlayerModify',
        meta: { cache: true, title: '安全射界', noAuth: true },
        component: () => import('@/views/openlayer/Modify.vue')
      },
      {
        path: 'OpenlayerImage',
        name: 'OpenlayerImage',
        meta: { cache: true, title: '静态底图', noAuth: true },
        component: () => import('@/views/openlayer/Image.vue')
      },
      {
        path: 'OpenlayerOverlay',
        name: 'OpenlayerOverlay',
        meta: { cache: true, title: '覆盖物', noAuth: true },
        component: () => import('@/views/openlayer/Overlay.vue')
      },
      {
        path: 'OpenlayerPoint',
        name: 'OpenlayerPoint',
        meta: { cache: true, title: '标点', noAuth: true },
        component: () => import('@/views/openlayer/Point.vue')
      },

      {
        path: 'antvBarBase',
        name: 'antvBarBase',
        meta: { cache: true, title: '柱状图', noAuth: true },
        component: () => import('@/views/antv/bar/Base.vue')
      },
      {
        path: 'antvBarStack',
        name: 'antvBarStack',
        meta: { cache: true, title: '堆叠柱状图', noAuth: true },
        component: () => import('@/views/antv/bar/Stack.vue')
      },
      {
        path: 'antvBarStackFold',
        name: 'antvBarStackFold',
        meta: { cache: true, title: '堆叠柱状图(展开数据)', noAuth: true },
        component: () => import('@/views/antv/bar/StackFold.vue')
      },
      {
        path: 'antvBarStackTranspose',
        name: 'antvBarStackTranspose',
        meta: { cache: true, title: '堆叠柱状图(翻转xy轴)', noAuth: true },
        component: () => import('@/views/antv/bar/StackTranspose.vue')
      },
      {
        path: 'antvBarGroups',
        name: 'antvBarGroups',
        meta: { cache: true, title: '分组柱状图', noAuth: true },
        component: () => import('@/views/antv/bar/Groups.vue')
      },
      {
        path: 'antvPieBase',
        name: 'antvPieBase',
        meta: {
          cache: true,
          title: '饼状图',
          noAuth: true
        },
        component: () => import('@/views/antv/pie/Base.vue')
      },
      {
        path: 'antvPieRose',
        name: 'antvPieRose',
        meta: {
          cache: true,
          title: '玫瑰环图',
          noAuth: true
        },
        component: () => import('@/views/antv/pie/Rose.vue')
      },
      {
        path: 'antvLineEasy',
        name: 'antvLineEasy',
        meta: {
          cache: true,
          title: '简单折线图',
          noAuth: true
        },
        component: () => import('@/views/antv/line/Easy.vue')
      },
      {
        path: 'antvLineBase',
        name: 'antvLineBase',
        meta: {
          cache: true,
          title: '折线图',
          noAuth: true
        },
        component: () => import('@/views/antv/line/Base.vue')
      },
      {
        path: 'antvLineArea',
        name: 'antvLineArea',
        meta: {
          cache: true,
          title: '面积图',
          noAuth: true
        },
        component: () => import('@/views/antv/line/Area.vue')
      },
      {
        path: 'antvMap',
        name: 'antvMap',
        meta: {
          cache: true,
          title: '地图',
          noAuth: true
        },
        component: () => import('@/views/antv/Map.vue')
      },

      {
        path: 'elementProgress',
        name: 'elementProgress',
        meta: {
          cache: true,
          title: '进度条动画',
          noAuth: true
        },
        component: () => import('@/views/element/Progress.vue')
      },
      {
        path: 'elementSwitch',
        name: 'elementSwitch',
        meta: {
          cache: true,
          title: 'Switch增强',
          noAuth: true
        },
        component: () => import('@/views/element/Switch.vue')
      },

      {
        path: 'i18nIcu',
        name: 'i18nIcu',
        meta: {
          cache: true,
          title: 'icu语法',
          noAuth: true
        },
        component: () => import('@/views/i18n/Icu.vue')
      },

      {
        path: 'scrollVertical',
        name: 'scrollVertical',
        meta: {
          cache: true,
          title: '竖向滚动',
          noAuth: true
        },
        component: () => import('@/views/scroll/Vertical.vue')
      },

      {
        path: 'elementCountTo',
        name: 'elementCountTo',
        meta: {
          cache: true,
          title: '数字翻牌器',
          noAuth: true
        },
        component: () => import('@/views/element/CountTo.vue')
      },

      {
        path: 'bpmnBase',
        name: 'bpmnBase',
        meta: {
          cache: true,
          title: 'bpmn',
          noAuth: true
        },
        component: () => import('@/views/bpmn/Base.vue')
      },

      {
        path: 'collapseForm',
        name: 'collapseForm',
        meta: {
          cache: true,
          title: '折叠表单',
          noAuth: true
        },
        component: () => import('@/views/collapse/Form.vue')
      }
    ]
  }
];
