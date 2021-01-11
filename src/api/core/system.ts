import {
    getJson
} from '@/utils/data/request'
// 获取用户导航栏
export function getSiderBar() {
    // 真实接口
    // return ajax(`base-data/sysUser/findMenusByUser`, { userId })
    // 模拟数据
    // 更改后需要退出登录
    return getJson([
        { "id": 1, name: '阿里图表', url: '', type: 1, parentid: 0 },
        { "id": 11, name: '柱状图', url: 'antvHome', type: 2, parentid: 1 },
        { "id": 12, name: '饼状图', url: 'antvPie', type: 2, parentid: 1 },
        { "id": 15, name: '玫瑰环图', url: 'antvPieRose', type: 2, parentid: 1 },
        { "id": 13, name: '折线图', url: 'antvLine', type: 2, parentid: 1 },
        { "id": 14, name: '地图', url: 'antvMap', type: 2, parentid: 1 },


        { "id": 2, name: 'openlayer', url: 'index', type: 1, parentid: 0 },
        { "id": 21, name: '基础底图', url: 'OpenlayerBase', type: 2, parentid: 2 },
        { "id": 22, name: '行政区划', url: 'OpenlayerGeo', type: 2, parentid: 2 },
        { "id": 23, name: '绘制插件', url: 'OpenlayerDraw', type: 2, parentid: 2 },
        { "id": 24, name: '安全射界', url: 'OpenlayerModify', type: 2, parentid: 2 },
        { "id": 25, name: '静态底图', url: 'OpenlayerImage', type: 2, parentid: 2 },
        { "id": 26, name: '覆盖物', url: 'OpenlayerOverlay', type: 2, parentid: 2 },
        { "id": 27, name: '标点', url: 'OpenlayerPoint', type: 2, parentid: 2 },


        { "id": 3, name: 'element', url: '', type: 1, parentid: 0 },
        { "id": 31, name: '进度条动画', url: 'elementProgress', type: 2, parentid: 3 }
    ])
}
