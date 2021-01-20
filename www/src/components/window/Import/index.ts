import ZbWindowImport from './src/main.vue';

(ZbWindowImport as any).install = function (Vue: any) {
    Vue.component((ZbWindowImport as any).options.name, ZbWindowImport);
};

export default ZbWindowImport;