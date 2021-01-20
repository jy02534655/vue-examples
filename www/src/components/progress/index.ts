import ZbProgress from './src/main.vue';

(ZbProgress as any).install = function(Vue:any) {
  Vue.component((ZbProgress as any).options.name, ZbProgress);
};

export default ZbProgress;