/*
 * @Author:
 * @Date:
 * @LastEditors: 赵修瞾
 * @LastEditTime: 2020-05-15 16:49:14
 * @FilePath: \src\utils\valid.ts
 * @Description:
 */
import util from '@/utils'
export default {
    // 不能输入空格或换行符
    isSpace(rule: any, value: any, callback: Function) {
        const str = /^\s*$/;
        if (value == "" || str.test(value)) {
            callback(new Error("不能输入空格或换行符"));
        } else {
            callback();
        }
    },
    // 前后不能有空格
    space(rule: any, value: any, callback: Function) {
        const str = /(^\s+)|(\s+$)/g;
        if (str.test(value)) {
            callback(new Error("前后不能有空格"));
        } else {
            callback();
        }
    },
    // 验证手机号码
    mobile(rule: any, value: any, callback: Function) {
        !util.mobileVerify(value) ? callback(new Error("请输入正确的手机号")) : callback();
    },
    // 判断用户账号不能为中文
    isChn(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^[A-Za-z0-9]+$/, value) ? callback(new Error("只能输入字母或数字")) : callback();
    },
    // 验证密码
    pass(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{8,16}$/, value) ? callback(new Error("密码由8到16位大小写字母和数字组成")) : callback();
    },
    // 只能输入大于等于0的正数
    isPositive(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^\d+(?=\.{0,1}\d+$|$)/, value) ? callback(new Error("只能输入大于等于0的正数")) : callback();
    },
    // 只能输入有1~2位小数的正数(不可以为0)
    isMoney(rule: any, value: any, callback: Function) {
        !util.regexVerify(/(^[1-9](\d+)?(\.\d{1,2})?$)|(^\d\.\d{1,2}$)/, value) ? callback(new Error("只能输入有1~2位小数的正数")) : callback();

        /** 下边这个正则有问题   输入0.01~ 0.09为false */
        // !util.regexVerify(/^(?!^(0\.0?0)|(0+)$)\d+(\.\d{1,2})?$/, value) ? callback(new Error("只能输入有1~2位小数的正数")) : callback();
    },
    // 只能输入有1~2位小数的正数(可以为0)
    isMoneyZero(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^(0|[1-9]\d*)(\s|$|\.\d{1,2}\b)/, value) ? callback(new Error("只能输入有1~2位小数的正数")) : callback();
    },
    // 银行卡号 6-19位数字与'-'组合
    blank(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^[0-9\-]{6,19}$/, value) ? callback(new Error("请输入正确的银行卡号")) : callback();
    },
    // 只能输入大于0小于等于1的小数
    isPercentage(rule: any, value: any, callback: Function) {
        const is = util.regexVerify(/(?!^0\.0?0$)^(0.[0-9]{1,2})$|^1$/, value);
        !is ? callback(new Error("只能输入大于0小于等于1的小数")) : callback();
    },
    mobileOrEmail(rule: any, value: any, callback: Function) {
        if (util.mobileVerify(value) || util.emailVerify(value)) {
            callback();
        } else {
            callback(new Error("请输入正确的手机号或中之保企业邮箱"))
        }
    },
    // 验证邮箱
    email(rule: any, value: any, callback: Function) {
        !util.emailVerify(value) ? callback(new Error("请输入正确的中之保企业邮箱")) : callback();
    },
    // 只能输入正整数
    integer(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^[0-9]*[1-9][0-9]*$/, value) ? callback(new Error("只能输入正整数")) : callback();
    },
    // 只能输入大于等于0的正整数
    positiveInteger(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^(0|[1-9][0-9]*)$/, value) ? callback(new Error("只能输入大于等于0的正整数")) : callback();
    },
    // 只能输入链接
    link(rule: any, value: any, callback: Function) {
        !util.linkVerify(value) ? callback(new Error("请输入正确的链接地址")) : callback();
    },
    maxNum(rule: any, value: any, callback: Function) {
        if (!Number.isFinite(value)) {
            callback(new Error('请输入数字'));
        } else if (value > rule.maxNum) {
            callback(new Error(`不能超过${rule.maxNum}`));
        } else {
            callback();
        }
    },
    minNum(rule: any, value: any, callback: Function) {
        if (!Number.isFinite(value)) {
            callback(new Error('请输入数字'));
        } else if (value < rule.minNum) {
            callback(new Error(`不能小于${rule.minNum}`));
        } else {
            callback();
        }
    },
    stepNum(rule: any, value: any, callback: Function) {
        if (!Number.isFinite(value)) {
            callback(new Error('请输入数字'));
        } else if (value % rule.stepNum) {
            callback(new Error(`只能是${rule.stepNum}的倍数`));
        } else {
            callback();
        }
    },
    // 身份证号校验
    idCard(rule: any, value: any, callback: Function) {
        !util.regexVerify(/^(\d{15}$|^\d{18}$|^\d{17}(\d|X|x))$/, value) ? callback(new Error("请输入正确的身份证号")) : callback();
    },
    // 校验微信号和手机号
    phoneOrWxNum(rule: any, value: any, callback: Function) {
        if (util.regexVerify(/^[0-9]/, value)) {
            !util.mobileVerify(value) ? callback(new Error("请输入正确的手机号")) : callback();
        } else {
            // 校验微信号
            !util.regexVerify(/^[a-zA-Z][a-zA-Z\d_-]{5,19}$/, value) ? callback(new Error("请输入合法的微信号")) : callback();
        }
    }
}
