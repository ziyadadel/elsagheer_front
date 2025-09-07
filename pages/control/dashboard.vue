<template>
  <Head>
    <Title>Dashboard - {{ App_Name }}</Title>
  </Head>

<!--creative states-->
<div class="creative-state-area">
    <div class="row">
        <div class="col-lg-12 col-12">
            <h4 class="creative-state-title">Dashboard</h4>
        </div>
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="creative-state-icon bg-danger text-center pull-left">
                <i class="vl_clip-board"></i>
            </div>
            <div class="creative-state-info text-center pull-left">
                <h3 class="mt-4">{{ dashboard?.count }}</h3>
                <p class="mb-0">Receipts</p>
                <!-- <div class=" widget-action-link ">
                    <small class="text-danger weight700">5% <i class="fa fa-long-arrow-down"></i></small>
                </div> -->

                <div class="">
                    <canvas id="state_order_chart" height="80"></canvas>
                </div>
            </div>
        </div>
        <div class="col-lg-4 col-md-6 mb-4" v-if="userStore?.user?.data?.role == 'admin' ">
            <div class="creative-state-icon bg-purple text-center pull-left">
                <i class="fa fa-vcard"></i>
            </div>
            <div class="creative-state-info text-center pull-left">
                <h3 class="mt-4">{{ dashboard?.users }}</h3>
                <p class="mb-0">User</p>
                <!-- <div class=" widget-action-link">
                    <small class="text-success weight700">5% <i class="fa fa-long-arrow-up"></i></small>
                </div> -->
                <div class="">
                    <canvas id="state_profit_chart" height="80"></canvas>
                </div>
            </div>
        </div>
    </div>
</div>
<!--/creative states-->

</template>
<script setup lang="ts">
import Cookie from "js-cookie";
import { ref } from 'vue';
import axios from 'axios';
import {  showSuccessToast, showFailToast } from 'vant';
import { MY_PUBLIC_STRING, App_Name } from '~/constants/public.js';
import { ModalsContainer } from 'vue-final-modal';
import { useModal } from '~/composables/useModal';
import { useSecurityRoles } from '@/composables/useSecurityRoles';
import { useRoute } from 'vue-router';
import { useUserStore } from '~/stores/user';


const route = useRoute();

const { hasActiveRole } = useSecurityRoles();


const props = defineProps();
const userStore = useUserStore();
const token = ref('');
const admin = ref(false);
const user = ref([]);
const crackers = ref({});
const loading = ref(false);

const dashboard = ref([]);

const fetchDashboard = async () => {
  try {
    let config = {};
    if (userStore.token) {
      config = {
        headers: {
          "Authorization": `Bearer ${userStore.token}`,
        },
      };
    }
    const response = await axios.get(MY_PUBLIC_STRING + 'dashboard', config);
    dashboard.value = response.data;
  } catch (error:any) {
    console.error('Error fetching data:', error);
    if (error.response && error.response.status === 401) {
        userStore.logout();
        return navigateTo("/");
    }
  }
};

onMounted(fetchDashboard);

const chechAuth = async() => {

  if(!userStore.token)
  {
    return navigateTo("/");
  }

}

onMounted(chechAuth);

onMounted(() => {
  // Add a specific class to the body when this page is loaded
  document.body.classList.add('dashboard-page-active');
});

onUnmounted(() => {
  // Remove the specific class from the body when this page is unloaded
  document.body.classList.remove('dashboard-page-active');
});


definePageMeta({
  layout: 'v13',
  middleware: 'user',
});
</script>
<style>
body.dashboard-page-active div.container-fluid 
{
    padding-left: 0 !important;
    padding-right: 0 !important;
}
body.dashboard-page-active div.container-fluid .creative-state-area
{
    height: 100vh;
}
</style>