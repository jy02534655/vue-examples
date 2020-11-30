import { Component, Vue } from 'vue-property-decorator';
import { mixinGridStore } from "@/mixin/grid/Store";
import { mixinGridOperation } from "@/mixin/grid/Operation";
@Component({
    mixins: [mixinGridStore, mixinGridOperation]
})
export class mixinGrid extends Vue {

}
