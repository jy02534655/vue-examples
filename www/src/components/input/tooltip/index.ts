import ZbTipInput from './src/main.vue';

(ZbTipInput as any).install = function(Vue:any) {
  Vue.component((ZbTipInput as any).options.name, ZbTipInput);
};

export default ZbTipInput;