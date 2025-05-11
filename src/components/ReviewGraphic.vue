<script setup>
const { item } = defineProps({ item: Object })
const meanDescription = ["Unbearable", "Bad", "Okay", "Great", "Amazing"]
const meanColor = ["#b91c1c", "#f97316", "#eab308", "#15803d", "#2563eb"]

</script>

<template>
  <div class="grid grid-cols-[1fr_2fr] h-48 w-full gap-4">
    <div class="flex flex-col px-4 py-3 items-center justify-around rounded-2xl"
      :style="{ background: meanColor[Math.round(item.reviewMetrics.mean) - 1] }">
      <div class="text-8xl font-bold">{{ item.reviewMetrics.mean.toFixed(1) }}</div>
      <div class="text-4xl font-header">{{ meanDescription[Math.round(item.reviewMetrics.mean) - 1] }}</div>
    </div>
    <div class="flex flex-col bg-dark rounded-2xl px-4 pb-3 pt-6">
      <div id="rating-bars" class="flex-5 relative flex gap-4 items-end border-b-2 border-white">
        <div class="flex items-end flex-1 h-full">
          <div class="relative rounded-t-2xl w-full"
            :style="{ height: item.scorePercent(1) + '%', background: meanColor[0] }">
            <div class="absolute bottom-full w-full text-center">{{ item.scoreCount(1) }}</div>
          </div>
        </div>
        <div class="flex items-end flex-1 h-full">
          <div class="relative rounded-t-2xl w-full"
            :style="{ height: item.scorePercent(2) + '%', background: meanColor[1] }">
            <div class="absolute bottom-full w-full text-center">{{ item.scoreCount(2) }}</div>
          </div>
        </div>
        <div class="flex items-end flex-1 h-full">
          <div class="relative rounded-t-2xl w-full"
            :style="{ height: item.scorePercent(3) + '%', background: meanColor[2] }">
            <div class="absolute bottom-full w-full text-center">{{ item.scoreCount(3) }}</div>
          </div>
        </div>
        <div class="flex items-end flex-1 h-full">
          <div class="relative rounded-t-2xl w-full"
            :style="{ height: item.scorePercent(4) + '%', background: meanColor[3] }">
            <div class="absolute bottom-full w-full text-center">{{ item.scoreCount(4) }}</div>
          </div>
        </div>
        <div class="flex items-end flex-1 h-full">
          <div class="relative rounded-t-2xl w-full"
            :style="{ height: item.scorePercent(5) + '%', background: meanColor[4] }">
            <div class="absolute bottom-full w-full text-center">{{ item.scoreCount(5) }}</div>
          </div>
        </div>
      </div>
      <div class="h-full flex gap-4 flex-1 text-2xl justify-around items-end text-center text-header">
        <div class="flex-1" :style="{ color: meanColor[0] }">1</div>
        <div class="flex-1" :style="{ color: meanColor[1] }">2</div>
        <div class="flex-1" :style="{ color: meanColor[2] }">3</div>
        <div class="flex-1" :style="{ color: meanColor[3] }">4</div>
        <div class="flex-1" :style="{ color: meanColor[4] }">5</div>
      </div>
    </div>
  </div>
</template>