import ZbDividing from './src/main.vue';

(ZbDividing as any).install = function (Vue: any) {
    Vue.component((ZbDividing as any).options.name, ZbDividing);
};

export default ZbDividing;