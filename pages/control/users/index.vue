<template>
  <Head>
    <Title>Users - {{ App_Name }}</Title>
  </Head>
  <NuxtLink to="/control/users/create" class="page">
    <button type="button" class="btn btn-success"><i class="fa fa-plus mr-2"></i>Add User</button>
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
                          <form @submit.prevent="search()">
                            <div class="form-row">

                              <div class="form-group col-4">
                                <label for="first_name">First Name</label>
                                <input type="text" v-model="form.first_name" class="form-control" id="first_name" aria-describedby="first_name" placeholder="First Name">
                                <!-- <small id="first_name" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="last_name">Last Name</label>
                                <input type="text" v-model="form.last_name" class="form-control" id="last_name" aria-describedby="last_name" placeholder="Last Name">
                                <!-- <small id="last_name" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="phone_number">Phone Number</label>
                                <input type="text" v-model="form.phone_number" class="form-control" id="phone_number" aria-describedby="phone_number" placeholder="Phone Number">
                                <!-- <small id="phone_number" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="email">Email</label>
                                <input type="email" v-model="form.email" class="form-control" id="email" aria-describedby="email" placeholder="email@example.com">
                                <!-- <small id="email" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="text-center col-12">
                                <button type="submit" class="btn btn-purple">Search</button>
                                <button type="button" class="btn btn-outline-secondary" @click="resetForm()">Reset</button>
                              </div>
                            </div>
                          </form>
                      </div>
                  </div>
              </div>
          </div>

          <div class="row">
            <div class="col-xl-12 col-md-12">
                <div class="card card-shadow mb-4">
                    <div class="card-header border-0">
                        <div class="custom-title-wrap bar-primary">
                            <div class="custom-title">Users Table</div>
                        </div>
                    </div>
                    <div class="card-body">
                        <table class="table">
                            <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th  scope="col">First Name</th>
                                <th scope="col">Last Name</th>
                                <th scope="col">Phone Number</th>
                                <th scope="col">Email</th>
                                <th scope="col">Role</th>
                                <th class="text-center" scope="col">Edit | Delete</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(res,index) in resultData.data" :key="index">
                              <td>{{ index + 1 }}</td>
                              <td>{{ res.first_name }}</td>
                              <td>{{ res.last_name }}</td>
                              <td>{{ res.phone_number }}</td>
                              <td>{{ res.email }}</td>
                              <td>{{ res.role }}</td>
                              <td>
                                <div class="have">
                                  <!-- <a target="" :href="`${MY_PUBLIC_STRING}invoice/pdf/${res.store_id}/${res.transactionNumber}`"></a> -->
                                  <!-- <a @click="reSendMessage(res.phone_number, res.store_id, res.transactionNumber)" class="edit"></a> -->
                                  <NuxtLink title="Edit" :to="`/control/users/edit?user=${res.id}`" class="edit"><i class='fa fa-edit'></i></NuxtLink>
                                  <NuxtLink @click="showDeleteModal(res.id)" title="Delete"  class="delete"><i class='fa fa-trash'></i></NuxtLink>
                                </div>
                              </td>
                            </tr>
                            </tbody>
                        </table>
                        <div class="row" v-if="resultData && resultData.links">
                          <div class="col-sm-12 col-md-5">
                            <div class="dataTables_info" id="data_table_info" role="status" aria-live="polite">
                              Showing {{ resultData.from || 0 }} to {{ resultData.to || 0 }} of {{ resultData.total || 0 }} entries
                            </div>
                          </div>
                          <div class="col-sm-12 col-md-7 flex-end">
                            <div class="dataTables_paginate paging_simple_numbers" id="data_table_paginate">
                              <ul class="pagination">
                                <!-- Previous Button -->
                                <li
                                  class="paginate_button page-item"
                                  :class="{ disabled: !resultData.links[0].url }"
                                >
                                  <NuxtLink
                                    v-if="resultData.links[0].url"
                                    to=""
                                    @click.prevent="change(resultData.links[0].label)"
                                    class="page-link"
                                  >
                                    Previous
                                  </NuxtLink>
                                  <span v-else class="page-link">Previous</span>
                                </li>

                                <!-- Page Numbers -->
                                <li
                                  v-for="(res, index) in resultData.links.slice(1, -1)" 
                                  :key="index"
                                  class="paginate_button page-item"
                                  :class="{ disabled: !res.url }"
                                >
                                  <NuxtLink
                                    v-if="res.url"
                                    to=""
                                    @click.prevent="change(res.label)"
                                    class="page-link"
                                  >
                                    {{ res.label }}
                                  </NuxtLink>
                                  <span v-else class="page-link">{{ res.label }}</span>
                                </li>

                                <!-- Next Button -->
                                <li
                                  class="paginate_button page-item"
                                  :class="{ disabled: !resultData.links[resultData.links.length - 1].url }"
                                >
                                  <NuxtLink
                                    v-if="resultData.links[resultData.links.length - 1].url"
                                    to=""
                                    @click.prevent="change(resultData.links[resultData.links.length - 1].label)"
                                    class="page-link"
                                  >
                                    Next
                                  </NuxtLink>
                                  <span v-else class="page-link">Next</span>
                                </li>
                              </ul>

                            </div>
                          </div>
                        </div>
                        <div v-else>
                          <p>No data available.</p>
                        </div>

                    </div>
                </div>
              </div>

            </div>

        </div>
      </div>
  <teleport to="body">
      <Modal v-if="showModal" @close="closeModal" @confirm="deleteItem">
          <!-- <div class="modal_header">
              <h1>تـأكـيـد</h1>
          </div> -->
          <i class='warning bx bx-message-square-error'></i>
          <h4>Are you sure about deleting this user?</h4>
          <h5>he is no longer exist after deleting</h5>
          <div class="modal-buttons">
              <button class="yes" @click="deleteItem">Yes</button>
              <button class="no" @click="closeModal">No</button>
          </div>
      </Modal>
  </teleport>
  <Teleport to="body" v-if="loading">
      <loader>
          <i class='bx bx-loader loader'></i>
      </loader>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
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




const formAdd = ref({
  name: '',
  kilo_price: '',
  day_price: '',
  priority: 1,
});

const addNew = async () => {
  // const router = useRouter();
    try {
        let config = {};
        if (userStore.token) {
            config = {
                headers: {
                "Authorization": `Bearer ${userStore.token}`,
                },
            };
        }

        const response = await axios.post(MY_PUBLIC_STRING + 'api/auth/rate',formAdd.value, config);
        // Check status code and print something accordingly
        if (response.status === 201) {
          toast.success(`${response.data.title}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
            search();
            // Call the function to show a notification
        } else if (response.status === 400 || response.status === 500) {
          toast.error(`${response.data.title}`,{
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
    } catch (error:any) {
      toast.error(`${error.response.data.title}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
          if (error.response && error.response.status === 401) {
            userStore.logout();
            return navigateTo("/");
        }
    }
};
// ###### ADD #########
const openStatus = ref(false);
const changedId = ref(0);
const result = ref(1);
const statusForm = ref({
  status: false,
  name: '',
});


const openStatusModal = async(idd:any) => {

  try {
    let config = {};
    if (userStore.token) {
        config = {
        headers: {
            "Authorization": `Bearer ${userStore.token}`,
            },
        };
    }
    const response = await axios.get(MY_PUBLIC_STRING + 'api/auth/rate/' + idd, config);
    statusForm.value = response.data.data;
    console.log(response);
    } catch (error:any) {
        console.error('Error fetching user:', error);
        if (error.response && error.response.status === 401) {
            userStore.logout();
            return navigateTo("/");
        }
    }
  console.log(idd);
  changedId.value = idd;
  // result.value = resultData.value.data[idd].id;
  openStatus.value = true;
  
}

const closeStatusModal = () => {
  openStatus.value = false;
}

const changeStatus = async() => {
  try {
  let config = {};
  if (userStore.token) {
      config = {
      headers: {
          "Authorization": `Bearer ${userStore.token}`,
          },
      };
  }
  const response = await axios.post(MY_PUBLIC_STRING + 'api/auth/rate-status/' + changedId.value,null ,config);
  closeStatusModal()
  search();
  if (response.status === 201 || response.status === 200) {
      console.log('Successfully change Status category:', response.status);
      messageOk(response.data.message);
      // Call the function to show a notification
  } else if (response.status === 400 || response.status === 500) {
      console.log('Bad request:', response.status);
      messageFail(response.data.message);
      // Handle 400 error case here
  } else {
      console.log('Unexpected response:', response);
      // Handle other status codes if needed
      messageFail(response.data.message);
  }
  } catch (error:any) {
    closeStatusModal();
    console.error(error);
    messageFail(error.response.data.message.name);
    messageFail(error.response.data.message.image);
    if (error.response && error.response.status === 401) {
      userStore.logout();
      return navigateTo("/");
    }
  }
}


const showModal = ref(false);
// const dataa = ref(false);

const resultData = ref({
  id: '',
  name: '',
  priority: 1,
  status: null,
  current_page: '',
  per_page: 10,
  total: '',
  data: [],
});




const url = ref(MY_PUBLIC_STRING + '');



const deleteItemId = ref(null);


const form = ref({
  first_name: "",
  last_name: "",
  phone_number: "",
  email: "",
  perPage:10,
});


const resetForm = () => {
  form.value.phone_number = '';
  form.value.first_name = "";
  form.value.last_name = "";
  form.value.email = "";
}


const showDeleteModal = (id:null) => {
  deleteItemId.value = id;
  showModal.value = true;
}

const closeModal = () => {
  showModal.value = false;
}

const deleteItem = async() => {
  // console.log("Deleting item with ID:", this.deleteItemId);
  try {
  let config = {};
  if (userStore.token) {
      config = {
      headers: {
          "Authorization": `Bearer ${userStore.token}`,
          },
      };
  }
  const response = await axios.post(MY_PUBLIC_STRING + 'auth/deleteUser/' + deleteItemId.value,null, config);
  search();
  if (response.status === 201 || response.status === 200) {
    toast.success(`${response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
      search();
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
  closeModal();
}
const search = async () => {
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
    const response = await axios.post(MY_PUBLIC_STRING + 'auth/getusers',form.value, config);
    // console.log(response.data);
    resultData.value = response.data.data;
    if(response.status === 200){
      toast.success(`${response.data.message}`,{
        autoClose: 2000,
        position: toast.POSITION.TOP_RIGHT,
      });
      loading.value = false;
    }else{
      toast.error(`${response.data.message}`,{
        autoClose: 2000,
        position: toast.POSITION.TOP_RIGHT,
      });
      resultData.value = [];
      loading.value = false;
    }
  } catch (error:any) {

    toast.error(`${error.response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
      resultData.value = [];

    if (error.response && error.response.status === 401) {
        userStore.logout();
        return navigateTo("/");
    }
  }
  loading.value = false;
};

const change = async() => {
  let config = {};
    if (userStore.token) {
      config = {
        headers: {
          "Authorization": `Bearer ${userStore.token}`,
        },
      };
  }
  let response = await axios.post(MY_PUBLIC_STRING + 'auth/getusers?page=' + resultData.value.current_page, form.value, config);
  resultData.value = response.data.data;
}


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
a.delete i,
a.edit i
{
  font-size: 20px;
}
a.delete i
{
  color: red;
}
</style>