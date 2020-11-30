export default {
    // 应用名称
    // 用于存储数据时添加前缀，避免数据污染
    appName: 'safetyManagement',
    // 系统标题
    title: '人工影响天气安全管理平台',
    // 副标题
    subtitle: '',
    // token名称
    tokenName: 'Authorization',
    // 在读取持久化数据失败时默认页面
    page: {
        opened: [{
            name: 'index',
            fullPath: '/index',
            meta: {
                name: 'index',
                title: '首页'
            }
        }]
    }
}