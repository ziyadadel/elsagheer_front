<template>
  <div>
    <Head>
      <Title> وزراة الداخلية</Title>
    </Head>
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { markRaw } from 'vue';

const modal = useModal();

const openConfirm = () => {
  modal.component.value = markRaw(ModalConfirm);
  modal.showModal();
};

const openOverview = () => {
  modal.component.value = markRaw(ModalOverview);
  modal.showModal();
};

</script>
<style>
@import 'swiper/swiper-bundle.css';


</style>