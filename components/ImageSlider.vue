<template>
    <div v-if="show" class="slider-overlay" @click.self="closeSlider">
      <div class="slider-container">
        <button class="prev-button" @click="prevImage">&lt;</button>
        <img
          :src="'data:image/jpeg;base64,' + images[currentIndex].FileContents"
          alt="Slider Image"
          class="slider-image"
        />
        <button class="next-button" @click="nextImage">&gt;</button>
      </div>
      <button class="close-button" @click="closeSlider">&times;</button>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, watch } from 'vue';
  
  // Define properties for the component
  const props = defineProps({
    images: {
      type: Array,
      required: true
    },
    startIndex: {
      type: Number,
      default: 0
    },
    show: {
      type: Boolean,
      required: true
    }
  });
  
  const emit = defineEmits(['close']);
  
  // Set the initial current index to the startIndex prop
  const currentIndex = ref(props.startIndex);
  
  // Update the current index if the startIndex changes
  watch(() => props.startIndex, (newIndex) => {
    currentIndex.value = newIndex;
  });
  
  // Navigate to the next image
  const nextImage = () => {
    currentIndex.value = (currentIndex.value + 1) % props.images.length;
  };
  
  // Navigate to the previous image
  const prevImage = () => {
    currentIndex.value = (currentIndex.value - 1 + props.images.length) % props.images.length;
  };
  
  // Emit close event to parent component
  const closeSlider = () => {
    emit('close');
  };
  </script>
  
  <style scoped>
  .slider-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  
  .slider-container {
    position: relative;
    max-width: 90%;
    max-height: 90%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .slider-image {
    max-width: 100%;
    max-height: 100%;
    display: block;
  }
  
  .prev-button,
  .next-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(255, 255, 255, 0.8);
    border: none;
    font-size: 2em;
    cursor: pointer;
    padding: 0.5em;
    z-index: 1001;
  }
  
  .prev-button {
    left: -60px;
  }
  
  .next-button {
    right: -60px;
  }
  
  .close-button {
    position: absolute;
    top: 20px;
    right: 20px;
    background-color: rgba(255, 255, 255, 0.8);
    border: none;
    font-size: 2em;
    cursor: pointer;
    padding: 0.2em 0.6em;
    z-index: 1001;
  }
  </style>
  