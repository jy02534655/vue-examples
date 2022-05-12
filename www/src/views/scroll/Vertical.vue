<template>
  <zb-scroll class="scroll-el" isVertical>
    <el-menu :default-active="activeMenu">
      <el-menu-item
        v-for="item of menuData"
        :key="item.id"
        :index="item.id.toString()"
      >
        {{ item.label }}
      </el-menu-item>
    </el-menu>
  </zb-scroll>
</template>
<script lang="ts">
import { Component, Vue } from 'vue-property-decorator';
import { Getter } from 'vuex-class';
import zbScroll from '@/components/scroll/Home.vue';
@Component({
  name: 'scrollVerticals',
  components: {
    zbScroll
  }
})
export default class index extends Vue {
  // 可用菜单数据
  @Getter('menu/aside') menuData: any;
  activeMenu: string = '';
}
</script>
<style scoped lang="scss">
.scroll-el {
  height: 500px;
  width: 200px;
  ::v-deep .el-icon {
    color: green;
  }
}
</style>
