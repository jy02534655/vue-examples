import { isEmpty, isNumber, pickBy, cloneDeep, escapeRegExp, forIn, filter, inRange, isFunction, find, forEach, isPlainObject, sortBy, pick, get, toNumber } from "lodash";
import {
    construct,
    destruct
} from '@aximario/json-tree';
import moment from "moment";
export default {
    /**
     * todo 需要优化分解
     * 循环遍历处理树形数据
     *
     * @param {*} data 数据源
     * @param {Function} callback 遍历方法
     * @param {string} [childName='children'] 子节点名称
     * @param {number} [level=1] 给每个节点添加层级字段，默认从1开始
     */
    eachTree(data: any, callback?: Function, childName: string = 'children', level: number = 1, startIndex = 1, stripeIndex: number = 1) {
        let current: any, children: any, dataStripeIndex;
        for (let i = 0, len = data.length; i < len; i++) {
            current = data[i];
            // 添加层级
            data[i].level = level;
            if (level == startIndex) {
                dataStripeIndex = i;
            } else if (level > startIndex) {
                dataStripeIndex = stripeIndex;
            }
            data[i].stripeIndex = dataStripeIndex;
            children = [];
            if (current[childName] && current[childName].length > 0) {
                children = current[childName];
            }
            callback && callback(current, children);
            if (children.length > 0) {
                this.eachTree(children, callback,
                    childName, level + 1, startIndex, dataStripeIndex
                );
            }
        }
    },
    /**
     * todo 是否可以用findKey来查找对应的元素位置 然后取值
     * 如果需要调整值的话用set来调整
     *
     * @param {*} data 数据源
     * @param {Function} callback 查询条件{a:1,b:2}或者查询方法
     * @param {string} [childName='children'] 子节点字段名称
     */
    findTree(data: any, queryData: any, childName: string = 'children') {
        // 根据条件查询数据
        let result = find(data, queryData);
        if (!result) {
            // 如果查询不到数据，遍历子节点
            forEach(data, item => {
                const list = item[childName];
                if (!isEmpty(list)) {
                    // 如果子节点中查到数据，结束循环
                    result = this.findTree(list, queryData, childName);
                    if (result) {
                        return false;
                    }
                }
            })
        }
        return result;
    },
    /**
     * 根据查询调整模糊查询树形数据
     *
     * @param {*} treeData 数据源
     * @param {*} queryData 查询条件{a:1,b:2}或者查询方法
     * @param {*} [{
     *         id = 'id',
     *         pid = 'parentId',
     *         children = 'children',
     *         orderBy 排序方式
     *     }={}]
     */
    queryTree(treeData: any, queryData: any, {
        id = 'id',
        pid = 'parentId',
        children = 'children',
        orderBy
    }: any = {}) {
        let queryFun: any;
        if (isFunction(queryData)) {
            queryFun = queryData;
        } else if (!isEmpty(queryData)) {
            // 清除查询条件中的空数据
            queryData = this.clearObject(cloneDeep(queryData));
            // 根据查询条件生成模糊查询正则表达式
            forIn(queryData, (value: any, key: any) => {
                queryData[key] = new RegExp(escapeRegExp(value), 'i')
            })
            queryFun = function (item: any) {
                let is = true;
                forIn(queryData, (value: any, key: any) => {
                    if (!value.test(item[key])) {
                        is = false;
                    }
                })
                return is;
            }
        }
        // 如果查询方法存在
        if (queryFun && !isEmpty(treeData)) {
            // 深拷贝
            treeData = cloneDeep(treeData);
            // 将树形数据转为扁平数据
            treeData = destruct(treeData, {
                id, pid, children
            })
            // 根据查询条件过滤数据
            treeData = filter(treeData, queryFun);
            // 如果有排序字段，重新排序
            if (!this.isEmpty(orderBy)) {
                treeData = sortBy(treeData, orderBy);
            }
            // 再将扁平数据转换为树形数据
            treeData = construct(treeData, {
                id, pid, children
            });
        }
        return treeData;
    },
    /**
     * 是否为obj对象并且是否有值
     *
     * @param {*} values
     * @returns
     */
    objectIsEmpty(values: any) {
        if (isPlainObject(values)) {
            return !isEmpty(values);
        }
        return true;
    },
    /**
     * 判断是否为空对象，空字符串，null
     * {},[],'',null会返回true
     * {a:''}这种也会返回true
     * @param {*} v
     * @returns
     */
    isEmpty(v: any) {
        if (isNumber(v)) {
            // 只要是数字就不算空
            return false;
        } else if (isPlainObject(v)) {
            // 如果是obj类型，清除掉里面的空数据
            v = this.clearObject(v);
        }
        return isEmpty(v);
    },
    // 清楚对象中空数据
    clearObject(o: any) {
        const me = this as any;
        return pickBy(o, (item: any) => {
            return !me.isEmpty(item);
        });
    },

    // 正则表达式验证
    regexVerify(regex: any, value: any) {
        return !this.isEmpty(value) ? regex.test(value) : true;
    },
    // 验证手机号码
    mobileVerify(value: any) {
        return this.regexVerify(/^[1][3,4,5,6,7,8,9][0-9]{9}$/, value)
    },
    // 验证邮箱
    emailVerify(value: any) {
        return this.regexVerify(/^([A-Za-z0-9\.])+\@zzbjr.com$/, value)
    },
    // 验证链接
    linkVerify(value: any) {
        return this.regexVerify(/(http|https):\/\/([\w.]+\/?)\S*/, value)
    },

    /**
     * 过滤列表数据，只返回指定字段
     *
     * @param {*} list [{a:1,b:2,c:3}]
     * @param {*} keys ['a','b']
     * @returns [{a:1,b:2}]
     */
    pickList(list: any, keys: any) {
        const data: any = [];
        forEach(list, item => {
            data.push(pick(item, keys))
        })
        return data;
    },
    /**
     * 输入范围校验方法,不包括最小值，可以包括最大值
     * @param {string} name 校验字段提示名称
     * @param {any} v 输入值
     * @param {any} maxValue 最大输入值
     * @param {any} minValue 最小输入值，默认为0
     */
    checkValueRange(name: string, v: any, maxValue: any, minValue: any = 0) {
        let mes;
        if (this.isEmpty(v)) {
            // 必填验证
            mes = `${name}必须填写`;
        } else if (
            minValue == v ||
            (!inRange(v, maxValue, minValue) && maxValue != v)
        ) {
            if (!(maxValue == v && minValue == v)) {
                // 范围验证
                mes = `${name}必须大于${minValue}且小于等于${maxValue}`;
            }
        }
        return mes;
    },
    /**
     * 获取数组组件集合
     *
     * @param {*} data 数据源
     * @param {*} [{
     *         idName = 'id', 主键名称
     *         isToString = true 是否转成字符串
     *     }={}]
     * @return {*}  {*}
     */
    getListIds(data: any, {
        idName = 'id',
        isToString = true
    }: any = {}): any {
        const ids: any = [];
        data.forEach((item: any) => {
            ids.push(get(item, idName));
        });
        return isToString ? ids.toString() : ids;
    },

    // 国内身份证验证
    isIdCard: function (sIdCard: string) {
        const CheckIdCard = {
            // Wi 加权因子 Xi 余数0~10对应的校验码 Pi省份代码
            Wi: [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2],
            Xi: [1, 0, 'X', 9, 8, 7, 6, 5, 4, 3, 2],
            Pi: [11, 12, 13, 14, 15, 21, 22, 23, 31, 32, 33, 34, 35, 36, 37, 41, 42, 43, 44, 45, 46, 50, 51, 52, 53, 54, 61, 62, 63, 64, 65, 71, 81, 82, 91] as any,

            brithday18: function (sIdCard: string) {
                const year = parseFloat(sIdCard.substr(6, 4));
                const month = parseFloat(sIdCard.substr(10, 2));
                const day = parseFloat(sIdCard.substr(12, 2));
                const checkDay = new Date(year, month - 1, day);
                const nowDay = new Date();
                if (year >= 1900 && year <= nowDay.getFullYear() && month == (checkDay.getMonth() + 1) && day == checkDay.getDate()) {
                    return true;
                }
            },

            // 检验15位身份证号码出生日期是否有效
            brithday15: function (sIdCard: string) {
                const year = parseFloat(sIdCard.substr(6, 2));
                const month = parseFloat(sIdCard.substr(8, 2));
                const day = parseFloat(sIdCard.substr(10, 2));
                const checkDay = new Date(year, month - 1, day);
                if (month == (checkDay.getMonth() + 1) && day == checkDay.getDate()) {
                    return true;
                }
            },

            // 检验校验码是否有效
            validate: function (sIdCard: string) {
                const aIdCard = sIdCard.split('') as any;
                let sum = 0;
                for (let i = 0; i < CheckIdCard.Wi.length; i++) {
                    sum += CheckIdCard.Wi[i] * aIdCard[i]; // 线性加权求和
                }
                const index = sum % 11; // 求模，可能为0~10,可求对应的校验码是否于身份证的校验码匹配
                if (CheckIdCard.Xi[index] == aIdCard[17].toUpperCase()) {
                    return true;
                }
            },
            // 检验输入的省份编码是否有效
            province: function (sIdCard: string) {
                const p2 = sIdCard.substr(0, 2);
                for (let i = 0; i < CheckIdCard.Pi.length; i++) {
                    if (CheckIdCard.Pi[i] == p2) {
                        return true;
                    }
                }
            }
        };

        if (sIdCard.match(/^\d{14,17}(\d|X)$/g) == null) { // 判断是否全为18或15位数字，最后一位可以是大小写字母X
            // 允许用户输入大小写X代替罗马数字的Ⅹ
            return false;
        } else if (sIdCard.length == 18) {
            if (CheckIdCard.province(sIdCard) && CheckIdCard.brithday18(sIdCard) && CheckIdCard.validate(sIdCard)) {
                return true;
            }
            return false;
        } else if (sIdCard.length == 15) {
            if (CheckIdCard.province(sIdCard) && CheckIdCard.brithday15(sIdCard)) {
                return true;
            }
            return false;
        }
    },
    /**
 * 判断是否为数字，包括数字字符串
 * @param {*} [val] 待检验值
 */
    isExNumber(val: any) {
        // isNaN(inputData)不能判断空串或一个空格
        // 如果是一个空串或是一个空格，而isNaN是做为数字0进行处理的，而parseInt与parseFloat是返回一个错误消息，这个isNaN检查不严密而导致的。
        if (parseFloat(val).toString() == "NaN") {
            return false;
        } else {
            return true;
        }
    },

    formattStringTime(date: any, toFormatt = 'YYYY.MM.DD', formFormatt = 'YYYY-MM-DD HH:mm:ss') {
        return moment(date, formFormatt).format(toFormatt);
    },
    disposeTime(date: any, formatt = 'YYYY-MM-DD') {
        return this.formattStringTime(date, formatt, formatt);
    },

    toNumber(v: any) {
        return v ? toNumber(v) : 0;
    }
}