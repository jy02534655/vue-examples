// 扁平数据与树形数据互转类
import { construct } from "@aximario/json-tree";
// 帮助类
import util from "@/utils/index";

import { cloneDeep } from "lodash"
// 用于action成功后设置数据,数据不会被处理
export function set(state: any, { name, data }: any = {}) {
    state[name] = data;
}
// 处理树形数据
export function tree(state: any, { name, data }: any) {
    // 将扁平数据转为树形数据
    const treeData = construct(cloneDeep(data), {
        pid: 'parentid'
    });
    // 循环树形数据，给数据加上层级字段level（这里暂时没用到）
    // 和stripeIndex字段（用于展示时加分组样式）
    util.eachTree(treeData);
    // 储存数据
    state[name] = treeData;
}
export default {}