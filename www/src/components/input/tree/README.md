### 扩展element-ui 2.x tree 控件
# 新增层级指示线

# 新增is-expand-all配置

通过is-expand-all控制全部展开/折叠

# 支持全局sass变量

//树形层级指示线颜色
$el-tree-line-color: #cccccc;
//折叠展开按钮颜色
$el-tree-ico-color: #c0c4cc;

需在vue.config.js新增以下配置
    css: {
        loaderOptions: {
            // 默认情况下 `sass` 选项会同时对 `sass` 和 `scss` 语法同时生效
            // 因为 `scss` 语法在内部也是由 sass-loader 处理的
            // 但是在配置 `data` 选项的时候
            // `scss` 语法会要求语句结尾必须有分号，`sass` 则要求必须没有分号
            // 在这种情况下，我们可以使用 `scss` 选项，对 `scss` 语法进行单独配置
            sass: {
                // @/assets/sass/all.scss 为你的scss路径
                data: `@import "@/assets/sass/all.scss";`
            }
        }
    }

# 用法

同 element-ui tree
注 :indent="0"为必须配置，否则会样式错乱

//
<zb-tree
    :data="treeData"
    :props="defaultProps"
    :is-expand-all="swift"
    :default-expand-all="swift"
    @node-click="handleNodeClick"
    highlight-current
    node-key="id"
    :indent="0"
></zb-tree>