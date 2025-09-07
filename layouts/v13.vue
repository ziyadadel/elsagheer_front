<template>
    <nav class="navbar navbar-expand-lg fixed-top navbar-light" id="mainNav">

        <!--brand name-->
        <nuxtLink class="navbar-brand" to="/control/dashboard" data-jq-dropdown="#jq-dropdown-1">
            <img class="pr-3 float-left" src="assets/img/logo.png" style="width: 74px; margin-top: 2px;"  alt=""/>
            <div class="float-left">
                <div>EL SAGHEER</div>
            </div>
        </nuxtLink>
        <!--/brand name-->


        <!--responsive nav toggle-->
        <button class="navbar-toggler" type="button" @click="isShow3 = !isShow3"  data-toggle="collapse" data-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <!--/responsive nav toggle-->


        <div class="collapse navbar-collapse" :class="{ show: isShow3 }" id="navbarResponsive">

            <!--left side nav-->
            <ul class="navbar-nav left-side-nav" id="accordion">

                <li class="nav-item" data-toggle="tooltip" data-placement="right" title="Receipts" @click.prevent="removeBodyClassIfExists('left-side-toggled')">
                    <a class="nav-link nav-link-collapse" :class="{ collapsed: !isShow }" @click="isShow = !isShow" data-toggle="collapse" data-target="#dashboard">
                        <i class="vl_dashboard"></i>
                        <span class="nav-link-text">Receipts </span>
                    </a>
                    <ul class="sidenav-second-level collapse" :class="{ show: isShow }" id="dashboard" data-parent="#accordion">
                        <li> <NuxtLink to="/control/receipt"> Find Receipts </NuxtLink></li>
                        <!-- <li> <a href="#">All Receipts</a> </li> -->
                    </ul>
                </li>

                <li v-if="userStore?.user?.data?.role == 'admin' " class="nav-item" data-toggle="tooltip" data-placement="right" title="Users" @click.prevent="removeBodyClassIfExists('left-side-toggled')">
                    <a class="nav-link nav-link-collapse" :class="{ collapsed: !isShow2 }" @click="isShow2 = !isShow2" data-toggle="collapse" data-target="#ui_elements">
                        <i class="vl_slider-h-range"></i>
                        <span class="nav-link-text">Users</span>
                    </a>
                    <ul class="sidenav-second-level collapse" :class="{ show: isShow2 }" id="ui_elements" data-parent="#accordion">
                        <li> <NuxtLink to="/control/users"> Find Users </NuxtLink></li>
                        <li> <NuxtLink to="/control/users/create"> New User </NuxtLink></li>
                        <!-- <li> <a href="#">Alerts</a> </li> -->
                    </ul>
                </li>
            </ul>
            <!--/left side nav-->

            <!--nav push link-->
            <ul class="navbar-nav sidenav-toggler" @click.prevent="toggleBodyClass('left-side-toggled')">
                <li class="nav-item">
                    <a class="nav-link text-center" id="left-nav-toggler">
                        <i class="fa fa-angle-left"></i>
                    </a>
                </li>
            </ul>
            <!--/nav push link-->

            <ul class="navbar-nav header-links ml-auto hide-arrow">
                <li class="nav-item dropdown" :class="{show : isShow4}">
                    <a @click="isShow4 = !isShow4" class="nav-link dropdown-toggle mr-lg-3" id="userNav" href="#" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <div class="user-thumb">
                            <img class="rounded-circle" src="assets/img/avatar/avatar1.jpg" alt=""/>
                        </div>
                    </a>
                    <div class="dropdown-menu dropdown-menu-right" :class="{show : isShow4}" aria-labelledby="userNav">
                        <div class="dropdown-item">{{ userStore?.user?.data?.email }}</div>
                        <nuxtLink class="dropdown-item" to="/control/users/changePassword">Change Password</nuxtLink>
                        <div class="dropdown-divider"></div>
                        <a class="dropdown-item" @click="logout()">Sign Out</a>
                    </div>
                </li>
            </ul>

        </div>
    </nav>
    <!--/navigation : sidebar & header-->
    <div class="content-wrapper">
        <div class="container-fluid">
            <slot />

            <!--footer-->
                <footer class="sticky-footer">
                <div class="container">
                    <div class="text-center">
                        <small>Copyright &copy; RamPoints 2025</small>
                    </div>
                </div>
                </footer>
            <!--/footer-->
        </div>

    </div>


</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUserStore } from '~/stores/user';

const userStore = useUserStore();


const isShow = ref(false);
const isShow2 = ref(false);
const isShow3 = ref(false);
const isShow4 = ref(false);


// Function to toggle body class
function toggleBodyClass(className: string) {
  const body = document.body;
  if (body.classList.contains(className)) {
    body.classList.remove(className);
  } else {
    body.classList.add(className);
  }
}

function removeBodyClassIfExists(className: string) {
  const body = document.body;
  if (body.classList.contains(className)) {
    body.classList.remove(className);
  }
}
const logout = () => {
  userStore.logout();
  return navigateTo("/");
}


</script>