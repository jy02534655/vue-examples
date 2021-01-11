export default [{
    path: '/login',
    name: "login",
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
    name: "RetrievePass",
    component: () => import('@/views/RetrievePass.vue'),
    hidden: true,
    meta: {
        noAuth: true
    }
},
{
    path: '/',
    name: "main",
    // 默认跳转首页
    redirect: '/index',
    component: () => import('@/layout/main/Home.vue'),
    meta: {
        noAuth: true
    },
    children: [
        {
            // 刷新页面
            name: "Refresh",
            path: '/Refresh',
            // 隐藏不在tab标签中显示
            hidden: true,
            component: () => import('@/views/Refresh.vue')
        }, {
            path: 'index', name: "index", meta: { cache: true, title: "首页", noAuth: true },
            component: () => import('@/views/welcome/Home.vue')
        }, {
            path: 'OpenlayerBase', name: "OpenlayerBase", meta: { cache: true, title: "基础底图", noAuth: true },
            component: () => import('@/views/openlayer/Base.vue')
        }, {
            path: 'OpenlayerGeo', name: "OpenlayerGeo", meta: { cache: true, title: "行政区划", noAuth: true },
            component: () => import('@/views/openlayer/Geo.vue')
        }, {
            path: 'OpenlayerDraw', name: "OpenlayerDraw", meta: { cache: true, title: "绘制插件", noAuth: true },
            component: () => import('@/views/openlayer/Draw.vue')
        }, {
            path: 'OpenlayerModify', name: "OpenlayerModify", meta: { cache: true, title: "安全射界", noAuth: true },
            component: () => import('@/views/openlayer/Modify.vue')
        }, {
            path: 'OpenlayerImage', name: "OpenlayerImage", meta: { cache: true, title: "静态底图", noAuth: true },
            component: () => import('@/views/openlayer/Image.vue')
        }, {
            path: 'OpenlayerOverlay', name: "OpenlayerOverlay", meta: { cache: true, title: "覆盖物", noAuth: true },
            component: () => import('@/views/openlayer/Overlay.vue')
        }, {
            path: 'OpenlayerPoint', name: "OpenlayerPoint", meta: { cache: true, title: "标点", noAuth: true },
            component: () => import('@/views/openlayer/Point.vue')
        },

        {
            path: 'antvHome', name: "antvHome", meta: { cache: true, title: "简单图表", noAuth: true },
            component: () => import('@/views/antv/Home.vue')
        }, {
            path: 'antvPie', name: "antvPie", meta: {
                cache: true, title: "饼状图", noAuth: true
            },
            component: () => import('@/views/antv/Pie.vue')
        }, {
            path: 'antvPieRose', name: "antvPieRose", meta: {
                cache: true, title: "玫瑰环图", noAuth: true
            },
            component: () => import('@/views/antv/pie/Rose.vue')
        }, {
            path: 'antvLine', name: "antvLine", meta: {
                cache: true, title: "折线图", noAuth: true
            },
            component: () => import('@/views/antv/Line.vue')
        }, {
            path: 'antvMap', name: "antvMap", meta: {
                cache: true, title: "地图", noAuth: true
            },
            component: () => import('@/views/antv/Map.vue')
        },


        {
            path: 'elementProgress', name: "elementProgress", meta: {
                cache: true, title: "进度条动画", noAuth: true
            },
            component: () => import('@/views/element/Progress.vue')
        }
    ]
}]