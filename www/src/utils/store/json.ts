import axios from 'axios'
import {
    dbGet,
    dbSet
} from '@/utils/store/db'
export default {
    /**
     * 根据地址获取对应的json数据，并缓存数据
     *
     * @param {*} url 地址
     * @param {string} path 缓存路径
     * @return {*}
     */
    getJson(url: any, path: string): any {
        const dbName = "json";
        // 用数据仓库名称加缓存路径组合成存储位置
        // 避免缓存路径是数字时会生成无效数据
        path = `${dbName}${path}`;
        return new Promise((resolve) => {
            // 从缓存读取数据
            dbGet({
                dbName,
                path
            }).then((data) => {
                if (data) {
                    // 如果有数据直接返回
                    resolve(data);
                } else {
                    // 如果没有读取数据返回并缓存数据
                    axios.get(url).then(({ data: value }) => {
                        dbSet({
                            dbName,
                            path,
                            value
                        })
                        resolve(value)
                    })
                }
            })
        })
    },
    /**
     * 根据行政区划编码获取对应的geo数据
     *
     * @param {string} path 行政区划编码
     * @return {*}
     */
    getGeo(path: string): any {
        // 行政区划编码前2位加0000组成父目录名称
        const basePath = path.substr(0, 2);
        return this.getJson(`./static/geo/${basePath}0000/${path}.json`, path)
    }
}