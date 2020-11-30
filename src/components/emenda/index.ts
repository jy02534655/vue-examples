import ZbEmenda from './src/main.vue';

(ZbEmenda as any).install = function (Vue: any) {
    Vue.component((ZbEmenda as any).options.name, ZbEmenda);
};

export default ZbEmenda;