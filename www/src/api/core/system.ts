import { getJson } from '@/utils/data/request';
// 获取用户导航栏
export function getSiderBar() {
  // 真实接口
  // return ajax(`base-data/sysUser/findMenusByUser`, { userId })
  // 模拟数据
  // 更改后需要退出登录
  return getJson([
    { id: 1, name: '阿里图表', url: '', type: 1, parentid: 0 },
    { id: 11, name: '柱状图', url: 'antvBarBase', type: 2, parentid: 1 },
    { id: 18, name: '堆叠柱状图', url: 'antvBarStack', type: 2, parentid: 1 },
    {
      id: 112,
      name: '堆叠柱状图(展开数据)',
      url: 'antvBarStackFold',
      type: 2,
      parentid: 1
    },
    {
      id: 113,
      name: '堆叠柱状图(翻转xy轴)',
      url: 'antvBarStackTranspose',
      type: 2,
      parentid: 1
    },
    { id: 19, name: '分组柱状图', url: 'antvBarGroups', type: 2, parentid: 1 },
    { id: 12, name: '饼状图', url: 'antvPieBase', type: 2, parentid: 1 },
    { id: 15, name: '玫瑰环图', url: 'antvPieRose', type: 2, parentid: 1 },
    // { "id": 114, name: '双层饼图', url: 'antvPieDouble', type: 2, parentid: 1 },
    { id: 13, name: '简单折线图', url: 'antvLineEasy', type: 2, parentid: 1 },
    { id: 17, name: '折线图', url: 'antvLineBase', type: 2, parentid: 1 },
    { id: 16, name: '面积图', url: 'antvLineArea', type: 2, parentid: 1 },
    { id: 14, name: '地图', url: 'antvMap', type: 2, parentid: 1 },

    { id: 2, name: 'openlayer', url: 'index', type: 1, parentid: 0 },
    { id: 21, name: '基础底图', url: 'OpenlayerBase', type: 2, parentid: 2 },
    { id: 22, name: '行政区划', url: 'OpenlayerGeo', type: 2, parentid: 2 },
    { id: 23, name: '绘制插件', url: 'OpenlayerDraw', type: 2, parentid: 2 },
    { id: 24, name: '安全射界', url: 'OpenlayerModify', type: 2, parentid: 2 },
    { id: 25, name: '静态底图', url: 'OpenlayerImage', type: 2, parentid: 2 },
    { id: 26, name: '覆盖物', url: 'OpenlayerOverlay', type: 2, parentid: 2 },
    { id: 27, name: '标点', url: 'OpenlayerPoint', type: 2, parentid: 2 },

    { id: 3, name: 'element', url: '', type: 1, parentid: 0 },
    {
      id: 31,
      name: '进度条动画',
      url: 'elementProgress',
      type: 2,
      parentid: 3
    },
    { id: 32, name: 'Switch增强', url: 'elementSwitch', type: 2, parentid: 3 },
    { id: 33, name: '数字翻牌器', url: 'elementCountTo', type: 2, parentid: 3 },

    { id: 4, name: '容器', url: '', type: 1, parentid: 0 },
    { id: 41, name: '竖向滚动', url: 'scrollVertical', type: 2, parentid: 4 },
    { id: 42, name: '折叠表单', url: 'collapseForm', type: 2, parentid: 4 },

    { id: 5, name: 'bpmn', url: '', type: 1, parentid: 0 },
    { id: 51, name: '基础', url: 'bpmnBase', type: 2, parentid: 5 }
    // { "id": 43, name: '视图2', url: '', type: 1, parentid: 0 },
    // { "id": 44, name: '视图3', url: '', type: 1, parentid: 0 },
    // { "id": 45, name: '视图4', url: '', type: 1, parentid: 0 },
    // { "id": 46, name: '视图5', url: '', type: 1, parentid: 0 },
    // { "id": 47, name: '视图6', url: '', type: 1, parentid: 0 },
    // { "id": 48, name: '视图7', url: '', type: 1, parentid: 0 },
    // { "id": 49, name: '视图8', url: '', type: 1, parentid: 0 },
    // { "id": 411, name: '视图9', url: '', type: 1, parentid: 0 },
    // { "id": 412, name: '视图10', url: '', type: 1, parentid: 0 },
    // { "id": 413, name: '视图11', url: '', type: 1, parentid: 0 },
    // { "id": 414, name: '视图12', url: '', type: 1, parentid: 0 },
    // { "id": 415, name: '视图13', url: '', type: 1, parentid: 0 },
    // { "id": 416, name: '视图14', url: '', type: 1, parentid: 0 },
    // { "id": 417, name: '视图15', url: '', type: 1, parentid: 0 }
  ]);
}
