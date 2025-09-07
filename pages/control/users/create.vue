<template>
  <Head>
    <Title>New User - {{ App_Name }}</Title>
  </Head>
  <NuxtLink to="/control/users" class="page">
    <button type="button" class="btn btn-success"><i class="fa fa-list mr-2"></i>All User</button>
  </NuxtLink>
  <div class="tab-content" id="pills-tabContent">
      <div class="tab-pane fade show active" id="round-form" role="tabpanel" aria-labelledby="round-form-tab">
          <div class="row">
              <div class="col-xl-12 col-md-12">
                  <div class="card card-shadow mb-4">
                      <div class="card-header border-0">
                          <div class="custom-title-wrap bar-primary">
                              <div class="custom-title">New User</div>
                          </div>
                      </div>
                      <div class="card-body">
                          <p class="text-muted">Here’s a quick search for your own Users</p>
                          <form @submit.prevent="addNew()">
                            <div class="form-row">

                              <div class="form-group col-4">
                                <label for="first_name">First Name</label>
                                <input type="text" v-model="formAdd.first_name" class="form-control" id="first_name" aria-describedby="first_name" placeholder="First Name" required>
                                <!-- <small id="first_name" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="last_name">Last Name</label>
                                <input type="text" v-model="formAdd.last_name" class="form-control" id="last_name" aria-describedby="last_name" placeholder="Last Name" required>
                                <!-- <small id="last_name" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="phone_number">Phone Number</label>
                                <input type="text" v-model="formAdd.phone_number" class="form-control" id="phone_number" aria-describedby="phone_number" placeholder="Phone Number" required>
                                <!-- <small id="phone_number" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="email">Email</label>
                                <input type="email" v-model="formAdd.email" class="form-control" id="email" aria-describedby="email" placeholder="email@example.com" required>
                                <!-- <small id="email" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="address">Address</label>
                                <input type="text" v-model="formAdd.address" class="form-control" id="address" aria-describedby="address" placeholder="Address" required>
                                <!-- <small id="address" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="password">Password</label>
                                <input type="password" v-model="formAdd.password" class="form-control" id="password" aria-describedby="password" placeholder="Password" required>
                                <!-- <small id="password" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              
                              <div class="form-group col-4">
                                <div>signup as Administrator !</div>
                                <label class="switch">
                                  <input
                                    type="checkbox"
                                    v-model="formAdd.role"
                                    :checked="isChecked"
                                  />
                                  <span class="slider round primary"></span>
                                </label>
                                <small id="switch" class="form-text text-muted">He will Control everything</small>
                              </div>


                              <div class="text-center col-12">
                                <button type="submit" class="btn btn-purple">Submit</button>
                                <button type="submit" class="btn btn-outline-secondary" @click="resetForm()">Reset</button>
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
import { ref,onMounted,reactive, computed } from 'vue';
import axios from 'axios';
import { MY_PUBLIC_STRING, App_Name } from '~/constants/public.js';
import { ModalsContainer } from 'vue-final-modal';
import { useModal } from '~/composables/useModal';
import {  showSuccessToast, showFailToast } from 'vant';
import { toast } from "vue3-toastify";
import 'vue3-toastify/dist/index.css';

const userStore = useUserStore();

const loading = ref(false);


// ###### ADD #########
const messageOk = (successMessage:string) => {
  showSuccessToast({
    message: successMessage,
    icon: 'success',
  });
};
const messageFail = (errorMessage:string) => {
  showFailToast({
    message: errorMessage,
    icon: 'cross',
  });
};

const isChecked = computed(() => formAdd.role === true);

const formAdd = reactive({
  first_name: "",
  last_name: "",
  phone_number: "",
  email: "",
  password: "",
  address: "",
  role: false,
});

const resetForm = () => {
  formAdd.value.first_name = '';
  formAdd.value.last_name = '';
  formAdd.value.phone_number = '';
  formAdd.value.email = "";
  formAdd.value.password = '';
  formAdd.value.address = '';
  formAdd.value.role = false;
}

const addNew = async () => {
  try {
    formAdd.role = formAdd.role ? 'admin' : 'user';

    let config = {};
    if (userStore.token) {
      config = {
        headers: {
          "Authorization": `Bearer ${userStore.token}`,
          "Content-Type": "application/json",  // Changed to application/json
        },
      };
    }

    const response = await axios.post(MY_PUBLIC_STRING + 'auth/user/register', formAdd, config);

    if (response.status === 200 || response.status === 201) {
      toast.success(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
    } else if (response.status === 400 || response.status === 500) {
      toast.error(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
    } else {
      toast.error(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
    }

  } catch (error:any) {
    toast.error(`${error.response.data.errors}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });

    if (error.response && error.response.status === 401) {
      userStore.logout();
      return navigateTo("/");
    }
  }
};

const checkAdmin = () => {
  if (userStore.user.data.role != 'admin') {
    return navigateTo("/control/dashboard");
  }
}
onMounted(checkAdmin);


definePageMeta({
  layout: 'v13',
  middleware: 'user',
});

</script>
<style scoped>
a.page
{
  display: block;
  margin-bottom: 20px;
}
form.modalForm div.section
{
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  margin-bottom: 10px;
}
form.modalForm div.section select
{
  text-align: center;
}
form.modalForm div.section select,
form.modalForm div.section input[type="text"]
{
  width: 40%;
}
div.section button
{
  border: none;
  background-color: #2313de;
  color: #fff;
  padding: 12px 15px;
  margin-left: 25px;
}
form.modalForm div.section input[type="submit"]
{
  border: none;
  background-color: #2313de;
  color: #fff;
  padding: 12px 45px;
}
</style>