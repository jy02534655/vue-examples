<template>
  <div>
    不满一行时
    <uxCollapseForm :itemLableWidth="85">
      <div class="item-el">
        <el-form-item label="建单">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <template slot="suffix">
        <el-button>搜索</el-button>
        <el-button>重置</el-button>
      </template>
    </uxCollapseForm>
    刚刚满一行折叠面板无额外内容时
    <uxCollapseForm :itemLableWidth="85">
      <div class="item-el">
        <el-form-item label="建单">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
    </uxCollapseForm>
    刚刚满一行时
    <uxCollapseForm :itemLableWidth="85">
      <div class="item-el">
        <el-form-item label="建单">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期11">
          <el-input></el-input>
        </el-form-item>
      </div>
      <template slot="suffix">
        <el-button>搜索</el-button>
        <el-button>重置</el-button>
      </template>
    </uxCollapseForm>
    多行时
    <uxCollapseForm>
      <div class="item-el">
        <el-form-item label="建单日期">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期">
          <el-input></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单日期">
          <el-input></el-input>
        </el-form-item>
      </div>
      <template slot="suffix">
        <el-button>搜索</el-button>
        <el-button>重置</el-button>
      </template>
    </uxCollapseForm>
  </div>
</template>
<script>
import uxCollapseForm from '@/components/collapse/Form.vue';

export default {
  name: 'CollapseForm',
  components: { uxCollapseForm },
  data() {
    return {};
  }
};
</script>
