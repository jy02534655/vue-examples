import ZbImgDetails from './src/main.vue';

(ZbImgDetails as any).install = function(Vue:any) {
  Vue.component((ZbImgDetails as any).options.name, ZbImgDetails);
};

export default ZbImgDetails;