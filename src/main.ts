import { createApp } from "vue";
import "./style.css";
import router from "./router";
import App from "./App.vue";

const app = createApp(App);

app.use(router);

if (!localStorage.getItem("lura_token")) {
  localStorage.setItem("lura_token", "mock-token");
  localStorage.setItem("lura_username", "mockuser123");
}

app.mount("#app");
