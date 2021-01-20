import ZbSwitch from './src/main.vue';

(ZbSwitch as any).install = function(Vue: any) {
    Vue.component((ZbSwitch as any).options.name, ZbSwitch);
};

export default ZbSwitch;