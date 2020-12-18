<template>
    <div>
        <zb-progress :show-text="false" :stroke-width="26" :percentage="70" :animationRange="-30">
        </zb-progress>
        <br />
        <zb-progress :show-text="false" :stroke-width="26" :percentage="30">
        </zb-progress>
        <br />
        <zb-progress :show-text="false" :stroke-width="26" :percentage="15" :animationTime='1000'>
        </zb-progress>
    </div>
</template>
<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import antvChart from "@/components/antv/chart/Line.vue";
@Component({ name: "elementProgress", components: { antvChart } })
export default class elementProgress extends Vue {}
</script>
