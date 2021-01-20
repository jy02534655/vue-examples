// 全局引入验证组件
import {
    localize,
    extend
} from "vee-validate";
import moment from "moment"
// 验证规则
import {
    required,
    oneOf,
    integer
} from "vee-validate/dist/rules";
import util from '@/utils/index'
// 必填验证
extend('required', required);
// 必须包含
extend('oneOf', oneOf);
// 正数
extend('integer', integer);
// 时间格式验证
extend('isTime', {
    params: ['formFormatt'],
    message(field: any) {
        return `${field}格式不正确`;
    },
    validate(value: any, {
        formFormatt = 'YYYY-MM-DD'
    }) {
        if (value.split('-').length < 3) {
            return false;
        }
        return (moment(value, formFormatt) as any)._isValid;
    }
});
// 银行卡号
extend('blank', {
    message(field: any) {
        return `${field}格式不正确`;
    },
    validate(value: any) {
        return util.regexVerify(/^[0-9\-]{6,19}$/, value);
    }
});
// 只能输入有1~2位小数的正数(不能为0)
extend('isMoney', {
    message(field: any) {
        return `${field}只能输入有1~2位小数的正数`;
    },
    validate(value: any) {
        return util.regexVerify(/(^[1-9](\d+)?(\.\d{1,2})?$)|(^\d\.\d{1,2}$)/, value);
    }
});
// 只能输入有1~2位小数的正数（允许为0）
extend('isMoneyZero', {
    message(field: any) {
        return `${field}只能输入有1~2位小数的正数`;
    },
    validate(value: any) {
        console.log(value, util.regexVerify(/^(([1-9]{1}\d*)|(0{1}))(\.\d{1,2})?$/, value));
        return util.regexVerify(/^(([1-9]{1}\d*)|(0{1}))(\.\d{1,2})?$/, value);
    }
});
// 本地化
import zh from 'vee-validate/dist/locale/zh_CN.json';
localize('zh_CN', zh)
