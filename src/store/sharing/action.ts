import store from "@/utils/store/cache"
import {
    dictionary
} from '@/api/sharing';
export const actions = {
    // 菜单类型
    async menuType(context: any) {
        store.loadCacheDataByFun(context, 'menuType', dictionary, 'menu_type');
    }
}
