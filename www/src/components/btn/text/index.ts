import ZbBtnText from './src/main.vue';

(ZbBtnText as any).install = function(Vue:any) {
  Vue.component((ZbBtnText as any).options.name, ZbBtnText);
};

export default ZbBtnText;