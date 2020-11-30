import ZbTreeSelect from './src/main.vue';

(ZbTreeSelect as any).install = function(Vue: any) {
    Vue.component((ZbTreeSelect as any).options.name, ZbTreeSelect);
};

export default ZbTreeSelect;