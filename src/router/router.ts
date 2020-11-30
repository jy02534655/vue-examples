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
            path: 'index', name: "index", meta: { noAuth: true, cache: true, title: "首页" },
            component: () => import('@/views/welcome/Home.vue')
        }
    ]
}]