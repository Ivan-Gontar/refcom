import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import "./assets/styles/style.sass";
import "./assets/styles/responsive.css";

const pinia = createPinia();
const app = createApp(App);

app.use(pinia).use(router);
app.mount("#app");
