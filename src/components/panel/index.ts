import ZbPanel from './src/main.vue';

(ZbPanel as any).install = function(Vue:any) {
  Vue.component((ZbPanel as any).options.name, ZbPanel);
};

export default ZbPanel;