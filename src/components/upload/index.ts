import ZbUpload from './src/main.vue';

(ZbUpload as any).install = function (Vue: any) {
    Vue.component((ZbUpload as any).options.name, ZbUpload);
};

export default ZbUpload;