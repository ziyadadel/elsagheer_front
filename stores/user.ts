import { defineStore } from 'pinia';
import axios from "axios";
import Cookies from 'js-cookie';
import { MY_PUBLIC_STRING } from '~/constants/public.js';
import { useRouter } from 'vue-router';
import {  showSuccessToast, showFailToast } from 'vant';
import { toast } from "vue3-toastify";


const router = useRouter() // Define router using useRouter

const messageOk = (successMessage:string) => {
  showSuccessToast({
    message: successMessage,
  });
};
const messageFail = (errorMessage:string) => {
  showFailToast({
    message: errorMessage,
    icon: 'cross',
  });
};

export const useUserStore = defineStore({
  id: 'user',
  state: () => ({
    isAuthenticated: false,
    user: [],
    ip: null,
    token: '',
    isShow: false,
    initialSlide: 0,
    securityLevelRoles: [],
  }),
  actions: {
    async login(email: string, password: string) {
      try {

        const response = await axios.post(MY_PUBLIC_STRING + 'admin/login', { email, password });
        const userData = response.data;

        // console.log(userData);
        Cookies.set('testToken', 'dummyValue');
        console.log(Cookies.get('testToken'));


        Cookies.set('authToken', userData.data.token);

        // Update state
        this.isAuthenticated = true;
        this.token = userData.data.token;
        this.user = userData.data;
        // this.securityLevelRoles = userData.data.user.securityLevelRoles;
        if (this.token) {
          // router.push("/admin/dashboard")
          return navigateTo("/control/dashboard");
        }
      } catch (error:any) {
        
          toast.error(`${error.response.data.message}`,{
            autoClose: 2000,
            position: toast.POSITION.TOP_RIGHT,
          });
        
      }

    },
    hasActiveRole(roleNames: []) {
      return roleNames.some(roleName => this.securityLevelRoles.some(role => role.roleName === roleName && role.isActive));
    },
    async logout() {
      Cookies.remove('authToken');
      this.isAuthenticated = false;
      this.user = [];
      this.token = '';
      router.push("/");
    },
    async setToken(token: string) {
      try {
        this.token = token;
        this.isAuthenticated = true;
    
        let config = {};
        if (this.token) {
          config = {
            headers: {
              "Authorization": `Bearer ${token}`,
            },
          };
        }
    
        // Debugging: Log the configuration
        console.log("Axios config:", config);
    
        const response = await axios.get(MY_PUBLIC_STRING + 'getadmin', config);
    
        // Debugging: Log the response status
        console.log("Response status:", response.status);
    
        if (response.status === 401) {
          this.logout();
          return navigateTo("/");
        }
    
        this.user = response.data;
      } catch (error:any) {
        // Debugging: Log any errors
        console.error("Error during setToken:", error);
        // Handle error appropriately
        if (error.response && error.response.status === 401) {
          this.logout();
          return navigateTo("/");
        }
        // Optionally, handle other errors here
      }
    },
    isShowTrue() {
      this.isShow = true;
    },
    isShowFalse() {
      this.isShow = false;
    },
    changinitialSlide(num: number) {
      this.initialSlide = num;
    },
  },
  getters: {

  },
})
