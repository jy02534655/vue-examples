import ZbHeaderSearch from './src/main.vue';

(ZbHeaderSearch as any).install = function(Vue:any) {
  Vue.component((ZbHeaderSearch as any).options.name, ZbHeaderSearch);
};

export default ZbHeaderSearch;