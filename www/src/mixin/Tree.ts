import { Component, Vue } from 'vue-property-decorator';
import { mixinGridHeader } from "@/mixin/grid/Header";
import { mixinGridOperation } from "@/mixin/grid/Operation";
import { mixinGridTreeStore } from "@/mixin/grid/TreeStore";
/**
 * 这是一个树形列表mixin类
 *
 * 集成mixinGridHeader,mixinGridOperation,mixinGridTreeStore
 *
 * @export
 * @class mixinTree
 * @extends {Vue}
 */
@Component({
    mixins: [mixinGridHeader, mixinGridOperation, mixinGridTreeStore]
})
export class mixinTree extends Vue {

}