<template>
    <Head>
      <Title>Change Password - {{ App_Name }}</Title>
    </Head>
    <div class="tab-content" id="pills-tabContent">
      <div class="tab-pane fade show active" id="round-form" role="tabpanel" aria-labelledby="round-form-tab">
          <div class="row">
              <div class="col-xl-12 col-md-12">
                  <div class="card card-shadow mb-4">
                      <div class="card-header border-0">
                          <div class="custom-title-wrap bar-primary">
                              <div class="custom-title">Users Search</div>
                          </div>
                      </div>
                      <div class="card-body">
                          <p class="text-muted">Here’s a quick change for your own Password</p>
                          <form @submit.prevent="changePassword()">
                            <div class="form-row">

                              <div class="form-group col-6">
                                <label for="oldPassword">Old Password</label>
                                <input type="password" v-model="changeForm.oldPassword" class="form-control" id="oldPassword" aria-describedby="oldPassword" placeholder="Old Password" required>
                                <!-- <small id="oldPassword" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-6">
                              </div>
                              <div class="form-group col-6">
                                <label for="password">New Password</label>
                                <input type="password" v-model="changeForm.password" class="form-control" id="password" aria-describedby="password" placeholder="Password" required>
                                <!-- <small id="password" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-6">
                                <label for="confirmPassword">Confirm Password</label>
                                <input type="password" v-model="changeForm.confirmPassword" class="form-control" id="confirmPassword" aria-describedby="confirmPassword" placeholder="Confirm Password" required>
                                <!-- <small id="confirmPassword" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="text-center col-12">
                                <button type="submit" class="btn btn-purple">Submit</button>
                              </div>
                            </div>
                          </form>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </div>
    <Teleport to="body" v-if="loading">
        <loader>
            <i class='bx bx-loader loader'></i>
        </loader>
    </Teleport>
  </template>
  <script setup lang="ts">
  import { ref } from 'vue';
  import axios from 'axios';
  import {  showSuccessToast, showFailToast } from 'vant';
  import { MY_PUBLIC_STRING, App_Name } from '~/constants/public.js';
  import { useRoute } from 'vue-router';
  import { toast } from "vue3-toastify";
import 'vue3-toastify/dist/index.css';


  const route = useRoute();
  
  const loading = ref(false);
  
  const userId = route.query.user;
  
  const userStore = useUserStore();
  
  const form = ref({
    name: "",
    userName: "",
    securityLevelId: "-1",
    isActive: true,
    unitId: "-1",
  });
  
  
  const messageOk = (message:any) => {
    showSuccessToast(message);
  };
  const messageFail = (message:any) => {
    showFailToast({
      message: message,
      icon: 'cross',
    });
  };

  const changeForm = ref({
    oldPassword: "",
    password: "",
    confirmPassword: ""
  });

  
  const changePassword = async () => {
  // Check if password and confirmPassword are the same
  if (changeForm.value.password !== changeForm.value.confirmPassword) {
    toast.error("كـلـمـة الـسـر غـيـر مـتـطـابـقـة", {
      autoClose: 2000,
      position: toast.POSITION.TOP_RIGHT,
    });
    return; // Exit the function to prevent submission
  }

  try {
    let config = {};
    if (userStore.token) {
      config = {
        headers: {
          "Authorization": `Bearer ${userStore.token}`,
          "Content-Type": "application/json",
        },
      };
    }

    const data = {
      old_password: changeForm.value.oldPassword,
      password: changeForm.value.password,
      password_confirmation: changeForm.value.confirmPassword,
    };

    const response = await axios.post(MY_PUBLIC_STRING + 'auth/changeAdminPassword', data, config);
    if (response.status === 200) {
      toast.success(`${response.data.message}`, {
        autoClose: 2000,
        position: toast.POSITION.TOP_RIGHT,
      });
    } else {
      toast.error(`${response.data.message}`, {
        autoClose: 2000,
        position: toast.POSITION.TOP_RIGHT,
      });
    }
  } catch (error:any) {
    toast.error(`${error.response?.data.message || "An error occurred"}`, {
      autoClose: 2000,
      position: toast.POSITION.TOP_RIGHT,
    });
    if (error.response && error.response.status === 401) {
      userStore.logout();
      return navigateTo("/");
    }
  }
};

  

  
  
  // const userFetch = async () => {
  //   loading.value = true;
  //   try {
  //     let config = {};
  //     if (userStore.token) {
  //       config = {
  //         headers: {
  //           "Authorization": `Bearer ${userStore.token}`,
  //         },
  //       };
  //     }
  //     const response = await axios.get(`${MY_PUBLIC_STRING}api/auth/getUser/${userId}`, config);
  //     form.value = response.data.data;
  
  //     console.log(response);
  //   } catch (error:any) {
  //     toast.error(`${error.response.data.title}`,{
  //           autoClose: 2000,
  //           position: toast.POSITION.TOP_RIGHT,
  //         });
  //     if (error.response && error.response.status === 401) {
  //       userStore.logout();
  //       return navigateTo("/");
  //     }
  //   }
  //   loading.value = false;
  // };
  
  
  // onMounted(userFetch);
  
  
  definePageMeta({
      layout: 'v13',
      middleware: 'user',
  });
  </script>
  <style scoped>
  div.quick_add form div.form div.confirm .item3
  {
    width: 70% !important;
  }
  </style>