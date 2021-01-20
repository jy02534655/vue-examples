import ZbTree from './src/main.vue';

(ZbTree as any).install = function(Vue: any) {
    Vue.component((ZbTree as any).options.name, ZbTree);
};

export default ZbTree;