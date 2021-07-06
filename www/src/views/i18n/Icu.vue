<template>
    <div>
        <div>
            <select v-model="locale" @change="$i18n.locale = locale">
                <option value="en">english</option>
                <option value="zh">中文</option>
            </select>
        </div>
        <div class="messages">
            <p>{{ $t("message.hello") }}</p>
            <p>{{ $t("message.plural", { n: 2 }) }}</p>
            <p>{{ $t("message.select", { gender: "female" }) }}</p>
            <p>{{ $t("message.number", { current: 0.5 }) }}</p>
            <p>{{ $t("message.time", { current: new Date() }) }}</p>
            <p>{{ $t("rules.required", [$t("message.company")]) }}</p>
            <p>{{ $tc("car", 1) }}</p>
            <p>{{ $tc("car", 2) }}</p>

            <p>{{ $tc("apple", 0) }}</p>
            <p>{{ $tc("apple", 1) }}</p>
            <p>{{ $tc("apple", 10, { count: 10 }) }}</p>
            <p>{{ $t('message.linked') }}</p>
        </div>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
@Component({ name: "i18nIcu" })
export default class i18nIcu extends Vue {
    locale: string = "zh";
}
</script>