import { Component, Vue } from 'vue-property-decorator';
@Component({
})
export class mixinTreeConfig extends Vue {
    // 默认树形配置
    // 可优化省略掉
    treeStyles: object = {
        width: "100%"
    };
    // 可优化省略掉
    selectParams: object = {
        clearable: true,
        placeholder: "请选择部门"
    };
    // 组织树配置
    // 是否全部展开/折叠组织树
    swift: boolean = true;

    get treeParams() {
        return {
            clickParent: true,
            "check-strictly": true,
            "default-expand-all": true,
            "expand-on-click-node": false,
            props: this.defaultProps,
            filterable: true
        }
    }
    defaultProps: object = {
        children: "children",
        label: "name",
        id: "id",
        value: "id",
        layer: "layer"
    };
}
