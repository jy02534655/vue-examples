import ZbImgList from './src/main.vue';

(ZbImgList as any).install = function(Vue:any) {
  Vue.component((ZbImgList as any).options.name, ZbImgList);
};

export default ZbImgList;