export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  head: {
    link: [
      // {
      //   rel: 'stylesheet',
      //   href: '~/assets/fonts/Cairo-Regular.ttf'
      // },
      { rel: 'icon', type: 'image/x-icon', href: '~/img/logo.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/img/logo.png' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/img/logo.png' },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/img/logo.png' },
    ],
  },
  mode: 'universal',
  modules: [
    '@pinia/nuxt',
    '@vant/nuxt',
    // 'usebootstrap',
    // 'bootstrap-vue/nuxt',
  ],
  buildModules: [
    // Other build modules...
    'pinia/nuxt',
    // '@nuxtjs/bootstrap-vue',
  ],
  // BootstrapVue module options
  bootstrapVue: {
    // BootstrapVue module configuration
  },
  pinia: {
    // autoImports: ["defineStore"],
    // storesDirs: ['./stores/**', './custom-folder/stores/**'],
  },
  imports: {
    dirs: ["./stores"],
  },
  css: [
    // Path to your CSS file
    '@/assets/vendor/c3chart/c3.min.css',
    '@/assets/vendor/vector-map/jquery-jvectormap-1.1.1.css',
    '@/assets/vendor/icheck/skins/all.css',
    '@/assets/vendor/jquery-ui/jquery-ui.min.css',
    '@/assets/vendor/jquery-dropdown-master/jquery.dropdown.css',
    '@/assets/vendor/m-custom-scrollbar/jquery.mCustomScrollbar.css',
    '@/assets/vendor/weather-icons/css/weather-icons.min.css',
    '@/assets/vendor/themify-icons/css/themify-icons.css',
    '@/assets/vendor/simple-line-icons/css/simple-line-icons.css',
    '@/assets/vendor/dashlab-icon/dashlab-icon.css',
    '@/assets/vendor/font-awesome/css/font-awesome.css',
    '@/assets/vendor/bootstrap/css/bootstrap.css',
    '@/assets/css/main.css',
    // '@/assets/css/main.css',
    // '@/assets/css/card.css',
    // '@/assets/css/form.css',
    // '~/assets/css/boxicons.css',
    // 'vue-final-modal/style.css',
    // 'bootstrap/dist/css/bootstrap.min.css',
  ],

  plugins: [
    // { src: '~/plugins/security-roles.client.js', mode: 'client' },
  ],
  nitro: {
    // IIS options default
    iis: {
      // merges in a pre-existing web.config file to the nitro default file
      mergeConfig: true,
      // overrides the default nitro web.config file all together
      overrideConfig: false,
    },
  },
  build: {
    // Ensure h3 is included
    transpile: ['h3'],
  },
});
