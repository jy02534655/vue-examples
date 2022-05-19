<template>
  <div>
    不满一行时
    <br />
    <br />
    <uxCollapseForm alwaysFloat ref="form" :model="formData" :rules="rules">
      <div class="item-el">
        <el-form-item label="建单" prop="name1">
          <el-input v-model="formData.name1"></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单1" prop="name2">
          <el-input v-model="formData.name2"></el-input>
        </el-form-item>
      </div>
      <div class="item-el">
        <el-form-item label="建单2" prop="name3">
          <el-input v-model="formData.name3"></el-input>
        </el-form-item>
      </div>
      <template slot="suffix">
        <el-button @click="onQueryClick">搜索</el-button>
        <el-button @click="onRestClick">重置</el-button>
      </template>
    </uxCollapseForm>
    不满一行时折叠面板跟随效果
    <br />
    <br />
    <uxCollapseForm>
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
    满一行且折叠面板无内容
    <br />
    <br />
    <uxCollapseForm>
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
    满一行且折叠面板有内容
    <br />
    <br />
    <uxCollapseForm>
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
    <br />
    <br />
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
    return {
      formData: {
        name1: '',
        name2: '',
        name3: ''
      },
      rules: {
        name1: [{ required: true, message: '请输入建单' }],
        name2: [{ required: true, message: '请输入建单1' }],
        name3: [{ required: true, message: '请输入建单2' }]
      }
    };
  },
  methods: {
    onQueryClick() {
      console.log('onQueryClick!');
      this.$refs.form.validate((valid) => {
        if (valid) {
          console.log('onQueryValidate!', this.formData);
        }
      });
    },
    onRestClick() {
      this.$refs.form.resetFields();
    }
  }
};
</script>
