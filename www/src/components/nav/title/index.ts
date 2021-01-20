import ZbNavTitle from './src/main.vue';

(ZbNavTitle as any).install = function(Vue:any) {
  Vue.component((ZbNavTitle as any).options.name, ZbNavTitle);
};

export default ZbNavTitle;