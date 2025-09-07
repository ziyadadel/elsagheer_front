<template>
    <swiper
      :modules="modules"
      :slides-per-view="1"
      loop
      navigation
      :pagination="{ clickable: true }"
      :scrollbar="{ draggable: true }"
      @swiper="onSwiper"
      @slideChange="onSlideChange"
      :initialSlide="userStore.initialSlide"
    >
    <swiper-slide>
        <div class="close" @click="isShow()"></div>
        <img src="~/assets/img/1.jpg" alt="">
    </swiper-slide>
    <swiper-slide>
        <div class="close" @click="isShow()"></div>
        <img src="~/assets/img/2.jpg" alt="">
        </swiper-slide>
        <swiper-slide>
        <div class="close" @click="isShow()"></div>
        <img src="~/assets/img/1.jpg" alt="">
        </swiper-slide>
        <swiper-slide>
        <div class="close" @click="isShow()"></div>
        <img src="~/assets/img/2.jpg" alt="">
    </swiper-slide>
    </swiper>
  </template>
  <script setup>
  import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
  import { Swiper, SwiperSlide } from 'swiper/vue';
  import { useUserStore } from '~/stores/user';
  
  const userStore = useUserStore();
  
  const isShow = () => {
      userStore.isShowFalse();
  };
  
  const onSwiper = (swiper) => {
      console.log(swiper);
  };
  
  const onSlideChange = () => {
      console.log('slide change');
  };
  
  const modules = [Navigation, Pagination, Scrollbar, A11y];
  </script>
  

<style scoped>
/* Additional styles for your component if needed */
.swiper
{
    width: 100vw;
    height: 100vh;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 500;
}
.swiper-backface-hidden .swiper-slide
{
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}
.swiper-backface-hidden .swiper-slide .close
{
    background-color: #000000b5;
    width: 100%;
    height: 100%;
}
.swiper-backface-hidden .swiper-slide img
{
    position: absolute;
    height: 95%;
}
.swiper-button-prev:after, .swiper-button-next:after
{
    padding: 50px 30px;
}
</style>
