<template>
  <Head>
    <Title>Receipts - {{ App_Name }}</Title>
  </Head>
    <div class="tab-content" id="pills-tabContent">
      <div class="tab-pane fade show active" id="round-form" role="tabpanel" aria-labelledby="round-form-tab">
          <div class="row">
              <div class="col-xl-12 col-md-12">
                  <div class="card card-shadow mb-4">
                      <div class="card-header border-0">
                          <div class="custom-title-wrap bar-primary">
                              <div class="custom-title">Receipts Search</div>
                          </div>
                      </div>
                      <div class="card-body">
                          <p class="text-muted">Here’s a quick search for your own receipts</p>
                          <form @submit.prevent="search()">
                            <div class="form-row">

                              <div class="form-group col-4">
                                <label for="storeName">Store Name</label>
                                <input type="text" v-model="form.store_name" class="form-control" id="storeName" aria-describedby="storeName" placeholder="Store Name">
                                <!-- <small id="storeName" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="storeAdress">Store Adress</label>
                                <input type="text" v-model="form.store_adress" class="form-control" id="storeAdress" aria-describedby="storeAdress" placeholder="Store Adress">
                                <!-- <small id="storeAdress" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="phoneNumber">Phone Number</label>
                                <input type="text" v-model="form.phone_number" class="form-control" id="phoneNumber" aria-describedby="phoneNumber" placeholder="Phone Number">
                                <!-- <small id="phoneNumber" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="customerName">Customer Name</label>
                                <input type="text" v-model="form.customer_name" class="form-control" id="customerName" aria-describedby="customerName" placeholder="Customer Name">
                                <!-- <small id="customerName" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="transactionNumber">Transaction Number</label>
                                <input type="text" v-model="form.transactionNumber" class="form-control" id="transactionNumber" aria-describedby="transactionNumber" placeholder="Transaction Number">
                                <!-- <small id="transactionNumber" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
                              </div>
                              <div class="form-group col-4">
                                <label for="reference">Reference</label>
                                <input type="text" v-model="form.reference" class="form-control" id="reference" aria-describedby="reference" placeholder="Reference">
                                <!-- <small id="reference" class="form-text text-muted">We'll never share your email with anyone else.</small> -->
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
                            <div class="custom-title">Receipts Table</div>
                        </div>
                    </div>
                    <div class="card-body">
                        <table class="table">
                            <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Store Name</th>
                                <th scope="col">Store Address</th>
                                <th scope="col">Customer Name</th>
                                <th scope="col">Phone Number</th>
                                <th scope="col">Transaction Number</th>
                                <th scope="col">Resend | show</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(res,index) in resultData.data" :key="res.id">
                              <td>{{ index + 1 }}</td>
                              <td>{{ res.store_name }}</td>
                              <td>{{ res.store_address }}</td>
                              <td>{{ res.customer_name }}</td>
                              <td>{{ res.phone_number }}</td>
                              <td>{{ res.transactionNumber }}</td>
                              <td>
                                <div class="have">
                                  <!-- <a target="" :href="`${MY_PUBLIC_STRING}invoice/pdf/${res.store_id}/${res.transactionNumber}`"></a> -->
                                  <a @click="reSendMessage(res.phone_number, res.store_id, res.transactionNumber)" class="edit"><i class='fa fa-send'></i></a>
                                  <NuxtLink title="Edit" target="_blank" :to="`${MY_PDF_STRING}invoices/${res.pdf_guid}.pdf`" class=""><i class='fa fa-eye'></i></NuxtLink>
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
      <Teleport to="body" v-if="loading">
      <loader>
          <i class='bx bx-loader loader'></i>
      </loader>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import { MY_PUBLIC_STRING, MY_PDF_STRING, App_Name } from '~/constants/public.js';
import { ModalsContainer } from 'vue-final-modal';
import { useModal } from '~/composables/useModal';
import {  showSuccessToast, showFailToast } from 'vant';
import { toast } from "vue3-toastify";
import 'vue3-toastify/dist/index.css';

const userStore = useUserStore();

const loading = ref(false);


const encodeTransactionNumber = (transactionNumber) => {
  return btoa(transactionNumber); // Encodes to Base64
}



const showModal = ref(false);
// const dataa = ref(false);

const resultData = ref({
  storeName: '',
  storeAdress: '',
  phoneNumber: '',
  customerName: '',
  transactionNumber: null,
  accountNumber: null,
  date: '',
  reference: '',
  per_page: 10,
  total: '',
  data: [],
});




const url = ref(MY_PUBLIC_STRING + '');



const form = ref({
  store_name: "",
  store_adress: "",
  phone_number: "",
  customer_name: "",
  transactionNumber: null,
  account_number: "",
  date: "",
  reference: "",
  perPage:10,
});


const resetForm = () => {
  form.value.store_name = '';
  form.value.store_adress = "";
  form.value.phone_number = "";
  form.value.customer_name = "";
  form.value.date = "";
  form.value.reference = "";
  form.value.transactionNumber = null;
  form.value.account_number = "";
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
    const response = await axios.post(MY_PUBLIC_STRING + 'transactions/search', form.value, config);
    resultData.value = response.data;

    if(response.status === 200)
    {
      toast.success("Transaction Fetched Successfuly",{
        autoClose: 2000,
        position: toast.POSITION.TOP_RIGHT,
      });
      loading.value = false;
    }
  } catch (error:any) {
    toast.error(`${error.response.data.message}`,{
        autoClose: 2000,
        position: toast.POSITION.TOP_RIGHT,
      });
      resultData.value.data = [];
    if (error.response && error.response.status === 401) {
        userStore.logout();
        return navigateTo("/");
    }
  }
  loading.value = false;
};

const change = async (pageLabel) => {
  try {
    loading.value = true;
    let config = {};

    // Check if the user token is available
    if (userStore.token) {
      config = {
        headers: {
          deviceId: `${userStore.ip}`,
          Authorization: `Bearer ${userStore.token}`,
        },
      };
    }

    // Ensure resultData and resultData.links are defined
    if (!resultData.value || !resultData.value.links) {
      loading.value = false;
      console.error("Pagination links not available.");
      return; // Exit if links are not available
    }

    const pageLink = resultData.value.links.find((link) => link.label === pageLabel);

    if (!pageLink || !pageLink.url) {
      loading.value = false;
      console.error("Invalid page link.");
      return; // Exit if the link is invalid or missing the URL
    }

    const pageNumber = new URL(pageLink.url).searchParams.get("page");


    // Make the API request with the page number
    const response = await axios.post(
      `${MY_PUBLIC_STRING}transactions/search?page=${pageNumber}`,
      form.value,
      config
    );

    resultData.value = response.data;
    loading.value = false;
  } catch (error) {
    loading.value = false;

    // Handle error and display a toast message
    toast.error(`${error.response.data.title}`, {
      autoClose: 2000,
      position: toast.POSITION.TOP_RIGHT,
    });

    if (error.response && error.response.status === 401) {
      userStore.logout();
      return navigateTo("/");
    }
  }
};




const reSendMessage = async(phone_number,store_id,transactionNumber) => {
  try{
      loading.value = true;
      let config = {};
      if (userStore.token) {
          config = {
              headers: {
                  "deviceId": `${userStore.ip}`,
                  "Authorization": `Bearer ${userStore.token}`,
              },
          };
      }
      let response = await axios.post(MY_PUBLIC_STRING + 'reSendMessage/' + phone_number + '/' + store_id + '/' + transactionNumber, null,config);
      // resultData.value = response.data;
      if(response.status === 200)
      {
        toast.success(`${response.data.step}`,{
          autoClose: 2000,
          position: toast.POSITION.TOP_RIGHT,
        });
      }
      loading.value = false;
  }catch(error:any){
      loading.value = false;
      toast.error(`${error.response.data.step}`,{
      autoClose: 2000,
      position: toast.POSITION.TOP_RIGHT,
    });
      if (error.response && error.response.status === 401) {
          userStore.logout();
          return navigateTo("/");
      }
  }
}


definePageMeta({
  layout: 'v13',
  middleware: 'user',
});

</script>


<style>
div.flex-end
{
  display: flex;
  justify-content: flex-end;
}
div.have
{
  width: 100%;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}
div.have a.edit i
{
  color: green;
  cursor: pointer;
}
</style>