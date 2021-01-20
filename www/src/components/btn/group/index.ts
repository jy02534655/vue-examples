import ZbBtnGroup from './src/main.vue';

(ZbBtnGroup as any).install = function(Vue:any) {
  Vue.component((ZbBtnGroup as any).options.name, ZbBtnGroup);
};

export default ZbBtnGroup;