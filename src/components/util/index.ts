import {
    defaultsDeep as lodashDefaultsDeep,
    isEmpty as lodashIsEmpty,
    isString,
    isBoolean,
    get,
    unset,
    defaults,
    isNumber,
    isPlainObject,
    pickBy
} from "lodash";

/**
 * 循环遍历处理树形数据
 *
 * @param {*} data 数据源
 * @param {Function} callback 遍历方法
 * @param {string} [childName='children'] 子节点名称
 * @param {number} [level=1]
 */
export function eachTree(data: any, callback: Function, childName: string = 'children', level: number = 1) {
    let current: any, children: any;
    for (let i = 0, len = data.length; i < len; i++) {
        current = data[i];
        // 添加层级
        data[i].level = level;
        children = [];
        if (current[childName] && current[childName].length > 0) {
            children = current[childName];
        }
        callback && callback(current, children);
        if (children.length > 0) {
            eachTree(children, callback, childName, level + 1);
        }
    }
}

/**
 * 判断是否为空对象，空字符串，null
 * {},[],'',null会返回true
 * {a:''}这种也会返回true
 * @export
 * @param {*} v 数据
 * @return {*} 是否为空
 */
export function isEmpty(v: any): any {
    if (isNumber(v)) {
        // 只要是数字就不算空
        return false;
    } else if (isPlainObject(v)) {
        // 如果是obj类型，清除掉里面的空数据
        v = this.clearObject(v);
    }
    return lodashIsEmpty(v);
}

/**
 * 清除对象中空数据
 *
 * @export
 * @param {*} o 数据
 * @return {*} 新数据
 */
export function clearObject(o: any): any {
    const me = this as any;
    return pickBy(o, (item: any) => {
        return !me.isEmpty(item);
    });
}

export function getListByConfig(list: any, config: any, isDeep = true): any {
    const data = [];
    list.forEach((item: any) => {
        item = getDataByConfig(item, config, isDeep);
        if (item) {
            data.push(item);
        }
    })
    return data;
}

/**
 * 根据映射配置获取数据
 * 有一个字段无值则返回null
 * @export
 * @param {*} data 原始数据
 * @param {*} config 映射配置
 * @return {*} 新数据
 */
export function getDataByConfig(data: any, config: any, isDeep = false): any {
    const item: any = {};
    let is = true;
    for (const name in config) {
        // 根据映射配置获取值
        const key = config[name],
            value = get(data, key);
        // 如果数据为空
        if (isEmpty(value)) {
            // 标识并跳出循环
            is = false;
            break;
        } else {
            item[name] = value;
            // 删除已经重新命名的数据
            unset(data, key);
        }
    }
    if (is && isDeep) {
        // 追加未处理数据
        defaults(item, data);
    }
    return is ? item : null;
}

/**
 * 深度合并配置与默认配置
 * 配置会覆盖默认配置
 * @export
 * @param {*} params 配置 如果配置是布尔类型/字符串类型，直接返回配置
 * @param {*} defaultParams 默认配置
 * @return {*} 合并后配置
 */
export function defaultsDeep(params: any, defaultParams: any): any {
    // 如果配置是布尔类型/字符串类型，直接返回配置
    if (isBoolean(params) || isString(params)) {
        return params;
    }
    return lodashDefaultsDeep(params, defaultParams);
}

export default {}