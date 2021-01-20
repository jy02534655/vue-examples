import ZbPass from './src/main.vue';

(ZbPass as any).install = function(Vue:any) {
  Vue.component((ZbPass as any).options.name, ZbPass);
};

export default ZbPass;