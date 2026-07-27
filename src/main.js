import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import reveal from '@/directives/reveal';
import '@/assets/styles.css';
import '@/config/firebase';

const app = createApp(App);

app.use(createPinia());
app.directive('reveal', reveal);
app.mount('#app');
