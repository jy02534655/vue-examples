import {
    ajaxBack,
    ajaxP,
    ajax, getJson
} from '@/utils/data/request'
// import cookies from '@/utils/store/cookies'
// 用户登录
export function userLogin(params: any) {
    return ajaxBack({
        url: `base-data/login/login`,
        method: 'post',
        data: params
    }, {
        isJson: false
    })
}

// 修改密码
export function updatePassWord(params: any) {
    return ajaxP(`base-data/login/updatePassword`, params)
}

// 用户退出登录
export function logout() {
    return ajaxBack({
        url: `base-data/login/logout`,
        method: 'get'
    })
}

// 获取验证码
export function getCode(params: any) {
    return ajax(`system/user/profile/updatePwd`, params)
}

// 找回密码
export function retrievePass(params: any) {
    return getJson({})
}

// 设值密码
export function setPass(params: any) {
    return getJson({})
}