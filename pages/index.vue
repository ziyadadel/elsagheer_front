<template>
  <Head>
    <Title> Login - {{ App_Name }}</Title>
  </Head>
  <div class="login">
    <div class="container">
      <div class="row">
        <div class="col-xl-12 d-lg-flex align-items-center">
          <div class="login-form">
            <h4 class="text-uppercase text-purple text-center mb-5">Login</h4>
            <form @submit.prevent="login">
              <div class="form-group">
                <input
                  type="email"
                  v-model="email"
                  class="form-control"
                  id="exampleInputEmail1"
                  placeholder="Enter email"
                />
              </div>
              <div class="form-group mb-4">
                <input
                  type="password"
                  v-model="password"
                  class="form-control"
                  id="exampleInputPassword1"
                  placeholder="Enter Password"
                />
              </div>
              <div class="form-group clearfix">
                <!-- <a href="#" class="float-left forgot-link my-2">Forgot Password?</a> -->
                <button type="submit" class="btn btn-purple float-right">LOGIN</button>
              </div>

              
            </form>
          </div>


          <div class="login-promo basic-gradient text-white position-relative">
            <div class="login-promo-content text-center">
              <a href="#" class="mb-4 d-block">
                <img class="pr-3 logo" src="assets/img/logo.png" alt="" />
                <span class="text-uppercase weight800 text-white f18">El Shagheer</span>
              </a>
              <h1 class="text-white">Let’s Start The Journey</h1>
              <p>Enter the most beautiful barber ever</p>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useUserStore } from '~/stores/user';
import { MY_PUBLIC_STRING, App_Name } from '~/constants/public.js';
import { useRouter } from 'vue-router';
import { toast } from "vue3-toastify";


const router = useRouter() 

// Define props and any reactive variables
const props = defineProps();
const userStore = useUserStore();
const email = ref('');
const password = ref('');

// Define the login and logout functions
const login = async() => {
  await userStore.login(email.value, password.value);
//   router.push("/admin/dashboard");
}

const logout = () => {
  userStore.logout();
}

const addFocus = () => {
	const inputField = document.activeElement;
	if (inputField) {
	const parent = inputField.parentNode.parentNode;
	parent.classList.add("focus");
	}
}

const removeFocus = () => {
	const usernameInput = document.querySelector('.input-div.one .input');
	const passwordInput = document.querySelector('.input-div.pass .input');

	if (usernameInput && usernameInput.value === "") {
		const parent = usernameInput.closest('.input-div');
		parent.classList.remove("focus");
	}

	if (passwordInput && passwordInput.value === "") {
		const parent = passwordInput.closest('.input-div');
		parent.classList.remove("focus");
	}
}

const chechAuth = async() => {

	if(userStore.token)
	{
		router.push("/control/dashboard");
	}

}

onMounted(chechAuth);

definePageMeta({
	middleware: 'user',
});



</script>

<style scoped>
div.login
{
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #2f3c4b;
  overflow-y: hidden;
  overflow-x: hidden;
}
img.logo
{
  width: 40%;
}
</style>