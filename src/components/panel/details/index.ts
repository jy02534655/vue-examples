import ZbPanelDetails from './src/main.vue';

(ZbPanelDetails as any).install = function(Vue:any) {
  Vue.component((ZbPanelDetails as any).options.name, ZbPanelDetails);
};

export default ZbPanelDetails;