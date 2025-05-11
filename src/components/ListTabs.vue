<script setup>
import { ref } from 'vue'
import IconPlus from './IconPlus.vue'
const tabOpen = ref(false)
const tabs = defineModel()
</script>

<template>
  <div class="rounded-2xl overflow-hidden">
    <div class="accordion-header transition w-full" @click="tabOpen = !tabOpen" :open="tabOpen ? '' : null">
      <div class="transition text-4xl font-header">
        View Options
      </div>
      <div class="aspect-square h-4/5 flex justify-center items-center">
        <IconPlus :open="tabOpen" />
      </div>
    </div>
    <div class="accordion-content transition-max-height" :open="tabOpen ? '' : null">
      <!-- ALL TABS -->
      <template v-for="(group, groupName) in tabs" :key="group">
        <div class="mt-8 last:my-8">
          <div class="label">{{ groupName }}</div>
          <div class="flex gap-1 rounded-bl-lg rounded-r-lg ">
            <div v-for="(tab, tabName) of group" :key="tab"
              class="flex-1 first:rounded-bl-lg last:rounded-r-lg bg-dark p-1">
              <label :for="`tab-${tabName}`" class="form-radio has-checked:bg-accent has-checked:text-white">
                <input :id="`tab-${tabName}`" type="checkbox" class="hidden" v-model="tabs[groupName][tabName].active">
                {{ tab.text }}
              </label>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>