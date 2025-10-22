import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* add fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { faCircleQuestion, faEyeSlash, faTrashCan } from '@fortawesome/free-regular-svg-icons'

library.add(faPlus, faCircleQuestion, faEyeSlash, faTrashCan)

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.use(createPinia())

app.mount('#app')
