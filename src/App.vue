<template>
    <div id="app">
        <transition name="fade">
            <router-view></router-view>
        </transition>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
@Component({})
export default class App extends Vue {
    beforeCreate() {
        const me = this as any,
            store = me.$store,
            reg = `token=([^&]*)(&|$)`,
            r = window.location.href.substr(1).match(reg);
        // 检查是否有token，有的话尝试自动登录
        if (r != null) {
            sessionStorage.setItem("isCentre", "1");
            // 登录
            store.dispatch("account/loginSuccess", {
                data: { token: unescape(r[1]) }
            });
        }
    }
}
</script>
<style lang="scss" scoped>
#app {
    min-width: 1024px;
    overflow-y: auto;
}

.fade-enter-active .fade-enter-active {
    transition: opacity 0.5s;
}

.fade-enter .fade-enter-active {
    opacity: 0;
}
</style>
