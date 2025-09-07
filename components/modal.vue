<template>
    <div class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <slot></slot>
        <!-- <div class="modal-buttons">
          <button class="yes" @click="handleYes">نـعـم</button>
          <button class="no" @click="closeModal">لا</button>
        </div> -->
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'Modal',
    methods: {
      closeModal() {
        this.$emit('close');
      },
      handleYes() {
        this.$emit('confirm');
      }
    }
  }
  </script>
  
  <style scope >

  </style>
  