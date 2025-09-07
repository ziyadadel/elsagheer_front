<template>
  <Head>
    <Title>Edit User - {{ App_Name }}</Title>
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
                              <div class="custom-title">Users Search</div>
                          </div>
                      </div>
                      <div class="card-body">
                          <p class="text-muted">Here’s a quick search for your own Users</p>
                          <form @submit.prevent="update()">
                            <div class="form-row">

                              <div class="form-group col-4">
                                <label for="first_name">First Name</label>
                                <input type="text" v-model="form.first_name" class="form-control" id="first_name" aria-describedby="first_name" placeholder="First Name" required>
                                <!-- <small id="first_name" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="last_name">Last Name</label>
                                <input type="text" v-model="form.last_name" class="form-control" id="last_name" aria-describedby="last_name" placeholder="Last Name" required>
                                <!-- <small id="last_name" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="phone_number">Phone Number</label>
                                <input type="text" v-model="form.phone_number" class="form-control" id="phone_number" aria-describedby="phone_number" placeholder="Phone Number" required>
                                <!-- <small id="phone_number" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="email">Email</label>
                                <input type="email" v-model="form.email" class="form-control" id="email" aria-describedby="email" placeholder="email@example.com" required>
                                <!-- <small id="email" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="address">Address</label>
                                <input type="text" v-model="form.address" class="form-control" id="address" aria-describedby="address" placeholder="Address" required>
                                <!-- <small id="address" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              
                              <div class="form-group col-4">
                                <div>signup as Administrator !</div>
                                <label class="switch">
                                  <input type="checkbox" v-model="isChecked" @change="form.role = isChecked ? 'admin' : 'user'" />
                                  <span class="slider round primary"></span>
                                </label>
                                <small id="switch" class="form-text text-muted">User will have administrative privileges if checked.</small>
                              </div>


                              <div class="text-center col-12">
                                <button type="submit" class="btn btn-purple">Submit</button>
                                <button type="button" class="btn btn-outline-primary" @click="changeModal = true">Change User Password</button>
                              </div>
                            </div>
                          </form>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </div>

  <!--Row-->
  <Teleport to="body" v-if="loading">
      <loader>
          <i class='bx bx-loader loader'></i>
      </loader>
  </Teleport>
  
  <Teleport to="body" v-if="changeModal">
    <Modal v-if="changeModal" @close="closeChangeModal" @confirm="changePassword">
    <form @submit.prevent="changePassword()" class="form-add">
        <div class="form form-add">
          <div class="containerrr">
              <div class="title-add">
                  <div class="top">
                      <h4>Change Password</h4>
                  </div>
              </div>

              <!-- <div class="section">
                <input id="oldPassword" type="password" v-model="changeForm.oldPassword" name="oldPassword" placeholder="Old Password" required >
                <label for="oldPassword">Old Password</label>
                  
              </div> -->
              
              <div class="section">
                <input id="password" type="password" v-model="changeForm.password" name="password" placeholder="New Password" required >
                <label for="password">New Password</label>
                  
              </div>
              
              <div class="section">
                <input id="confirmPassword" type="password" v-model="changeForm.confirmPassword" name="confirmPassword" placeholder="Confirm Password" required >
                <label for="confirmPassword">Confirm Password</label>
                  
              </div>

          </div>
          <div class="confirm">
              <div class="section item2 item3">
                <button class="submit" type="submit" >Submit</button>
              </div>
          </div>
        </div>
      </form>
    </Modal>
  </Teleport>
</template>
<script setup lang="ts">
import { ref,onMounted,reactive, computed } from 'vue';
import axios from 'axios';
import {  showSuccessToast, showFailToast } from 'vant';
import { MY_PUBLIC_STRING, App_Name } from '~/constants/public.js';
import { useRoute } from 'vue-router';
import { toast } from "vue3-toastify";
import 'vue3-toastify/dist/index.css';
import { useUserStore } from '~/stores/user';


const route = useRoute();

const loading = ref(false);

const userId = route.query.user;

const userStore = useUserStore();

const form = reactive({
  first_name: "",
  last_name: "",
  phone_number: "",
  email: "",
  address: "",
  role: false,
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

const changeModal = ref(false);
const changeForm = ref({
  oldPassword: "",
  password: "",
  confirmPassword: ""
});

const closeChangeModal = () => {
  changeModal.value = false;
}

const changePassword = async () =>{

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
            "Content-Type": "application/json",  // Changed to application/json
          },
      };
  }

  const data = {
    old_password: changeForm.value.oldPassword,
    password: changeForm.value.password,
    password_confirmation: changeForm.value.confirmPassword,
  };

  const response = await axios.post(MY_PUBLIC_STRING + 'auth/changeUserPassword/' + userId, data , config);
  if (response.status === 200) {
    toast.success(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
      // Call the function to show a notification
  } else if (response.status === 400 || response.status === 500) {
    toast.error(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
      // Handle 400 error case here
    } else {
      toast.error(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
  }

  closeChangeModal();

  } catch (error:any) {
    toast.error(`${error.response.data.title}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
  if (error.response && error.response.status === 401) {
      userStore.logout();
      return navigateTo("/");
  }
  closeChangeModal();
  }
}


const update = async () => {
    try {


        let config = {};
        if (userStore.token) {
            config = {
                headers: {
                  "Authorization": `Bearer ${userStore.token}`,
                  "Content-Type": "application/json",  // Changed to application/json
                },
            };
        }

        const data = {
          id: userId,
          first_name: form.first_name,
          last_name: form.last_name,
          phone_number: form.phone_number,
          email: form.email,
          address: form.address,
          role: isChecked.value ? 'admin' : 'user',
        };


        const response = await axios.post(MY_PUBLIC_STRING + 'auth/updateUser/' + userId, data , config);
        userFetch();
		if (response.status === 200) {
      toast.success(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
            // Call the function to show a notification
        } else if (response.status === 400 || response.status === 500) {
          toast.error(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
            // Handle 400 error case here
          } else {
            toast.error(`${response.data.title}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
        }
        // await fetchCountries();
    } catch (error:any) {
      toast.error(`${error.response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
        if (error.response && error.response.status === 401) {
            userStore.logout();
            return navigateTo("/");
        }
    }
};

const isChecked = ref(false); // Use ref for dynamic role flag


watch(isChecked, (newVal) => {
  form.role = newVal ? 'admin' : 'user';
});

watch(() => form.role, (newVal) => {
  isChecked.value = newVal === 'admin';
});


const userFetch = async () => {
  loading.value = true;
  try {
    let config = {};
    if (userStore.token) {
      config = {
        headers: {
          "Authorization": `Bearer ${userStore.token}`,
        },
      };
    }

    const response = await axios.get(`${MY_PUBLIC_STRING}show/${userId}`, config);
    const user = response.data.data[0];

    form.first_name = user.first_name;
    form.last_name = user.last_name;
    form.email = user.email;
    form.address = user.address;
    form.phone_number = user.phone_number;
    form.role = user.role;

    // Update isChecked based on the fetched role value
    isChecked.value = user.role === 'admin'; // Adjust as needed based on your role logic

    console.log(response);
  } catch (error:any) {
    toast.error(`${error.response?.data?.message || 'Error fetching user data'}`, {
      autoClose: 2000,
      position: toast.POSITION.TOP_RIGHT,
    });
    if (error.response?.status === 401) {
      userStore.logout();
      return navigateTo("/");
    }
    loading.value = false;
  }
  loading.value = false;
};



onMounted(userFetch);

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
div.quick_add form div.form div.confirm .item3
{
  width: 70% !important;
}
</style>