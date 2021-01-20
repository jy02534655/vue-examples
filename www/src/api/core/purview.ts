import {
    ajax, ajaxP, getJson
} from '@/utils/data/request'
import { omit } from 'lodash'
// 树形数据
export function tree() {
    return ajax(`base-data/sysMenu/findAll`)
}
// 新增
export function add(params: any) {
    // 新增时没有id
    return ajaxP(`base-data/sysMenu/saveOrUpdate`, omit(params, 'id'), {
        // 请求成功后弹窗提示
        isSuccessToast: true
    })
}
// 修改
export function edit(params: any) {
    return ajaxP(`base-data/sysMenu/saveOrUpdate`, params, {
        // 请求成功后弹窗提示
        isSuccessToast: true
    })
}
// 删除
export function del(id: any) {
    return ajax(`base-data/sysMenu/delete`, { id }, {
        // 请求成功后弹窗提示
        isSuccessToast: true
    })
}

// 统计
export function count() {
    return getJson({ mokuai: 25, anniu: 50, caidan: 500 })
}