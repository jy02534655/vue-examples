import ZbTree from './input/tree'
import ZbTreeSelect from './input/treeSelect'
import Zbpass from './input/pass'
import ZbBtnGroup from './btn/group'
import ZbBtnText from './btn/text'
import ZbNavTitle from './nav/title'
import ZbTipInput from './input/tooltip'
import ZbWindowImport from './window/Import'
import ZbUpload from './upload'
import ZbEmenda from './emenda'
import ZbPanel from './panel'
import ZbPanelTitle from './panel/title'
import ZbPanelDetails from './panel/details'
import ZbDividing from './dividing'
import ZbImgList from './img/list'
import ZbImgDetails from './img/details'
import ZbHeaderSearch from './header/search'
import ZbProgress from './progress'
import ZbSwitch from './switch'
const components = [
    ZbTree,
    ZbTreeSelect,
    Zbpass,
    ZbBtnGroup,
    ZbNavTitle,
    ZbTipInput,
    ZbBtnText,
    ZbWindowImport,
    ZbUpload,
    ZbPanelTitle,
    ZbEmenda,
    ZbPanel,
    ZbPanelDetails,
    ZbDividing,
    ZbImgList,
    ZbImgDetails,
    ZbHeaderSearch,
    ZbProgress,
    ZbSwitch
]

const install = (Vue: any) => {
    components.forEach((component: any) => {
        Vue.component(component.options.name, component);
    });
};

if (typeof window !== 'undefined' && window.Vue) {
    install(window.Vue);
}

export default {
    install,
    ZbTree,
    ZbTreeSelect,
    Zbpass,
    ZbBtnGroup,
    ZbNavTitle,
    ZbTipInput,
    ZbBtnText,
    ZbWindowImport,
    ZbUpload,
    ZbPanelTitle,
    ZbEmenda,
    ZbPanel,
    ZbPanelDetails,
    ZbDividing,
    ZbImgList,
    ZbImgDetails,
    ZbHeaderSearch,
    ZbSwitch
}