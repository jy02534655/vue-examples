import {
    ajax
} from '@/utils/data/request'

// 字典数据
export function dictionary(code:any) {
    return ajax('base-data/sysDictonary/findByPCode', { code })
}



