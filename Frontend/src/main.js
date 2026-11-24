import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import Toast from 'vue-toastification';
//Libreria de bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
//Libreria para usar toasts
import 'vue-toastification/dist/index.css'
//Librerias de Vue Font-Awesome
import { library } from '@fortawesome/fontawesome-svg-core';
import { faHome, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faUsers, faUserFriends, faChartLine, faUser, faCirclePlus, faRightFromBracket  } from '@fortawesome/free-solid-svg-icons'; 
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'; 

//Agrego los iconos que voy a necesitar
library.add(faHome, faHeart, faUsers, faUserFriends, faChartLine, faUser, faCirclePlus, faRightFromBracket); 

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Toast)
app.component('font-awesome-icon', FontAwesomeIcon) 

app.mount('#app')
