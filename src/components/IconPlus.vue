<script setup>
const props = defineProps({ open: Boolean })
</script>

<template>
    <svg xmlns="http://www.w3.org/2000/svg" class="h-4/5 w-4/5" viewBox="0 0 160 160">
        <rect class="transition-transform origin-center fill-white open:rotate-90" x="70" width="20" height="160"
            :open="props.open ? '' : null" />
        <rect class="transition-transform origin-center fill-white" y="70" width="160" height="20" />
    </svg>
</template>