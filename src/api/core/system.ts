import {
    ajax, getJson
} from '@/utils/data/request'
// 获取用户导航栏
export function getSiderBar(userId: any) {
    // 真实接口
    // return ajax(`base-data/sysUser/findMenusByUser`, { userId })
    // 模拟数据
    // 更改后需要退出登录
    return getJson([
        // 注意id不能重复
        // 第一级目录，因为没有上级目录所以parentid为0,type为1
        { "id": 1, name: '地图', url: '', type: 1, parentid: 0 }
    ])
}
