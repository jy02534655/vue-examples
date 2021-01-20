/*
 * @Author: 赵修瞾
 * @Date: 2020-04-30 17:12:55
 * @LastEditors: 赵修瞾
 * @LastEditTime: 2020-04-30 17:14:59
 * @FilePath: \src\init\multi.js
 * @Description:
 */
import Vue from 'vue'


import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

// 自定义组件
import ZzbVue from '@/components/index';
// 文件预览组件
import ZbFileView from '@/components/fileView/index'
Vue.prototype.$ZbFileView = ZbFileView;
// 引入全局css
import '@/assets/sass/all.scss'

Vue.use(ElementUI);
Vue.use(ZzbVue);