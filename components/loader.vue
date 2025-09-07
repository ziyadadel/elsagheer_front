<template>
  <div class="modal-overlay" @click="closeModal">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'loader',
}
</script>

<style scoped>
.modal-overlay
{
  background-color: rgb(0 0 0 / 16%);
}
</style>
