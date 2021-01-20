import { Component, Vue } from 'vue-property-decorator';
import { mixinGridHeader } from "@/mixin/grid/Header";
import { mixinGridStore } from "@/mixin/grid/Store";
import { mixinGridOperation } from "@/mixin/grid/Operation";
@Component({
    mixins: [mixinGridHeader, mixinGridStore, mixinGridOperation]
})
export class mixinColumnGrid extends Vue {

}
