import ZbPanelTitle from './src/main.vue';

(ZbPanelTitle as any).install = function(Vue:any) {
  Vue.component((ZbPanelTitle as any).options.name, ZbPanelTitle);
};

export default ZbPanelTitle;