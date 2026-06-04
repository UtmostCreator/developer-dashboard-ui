import { createApp } from 'vue';
import App from './App.vue';
import './assets/main.css';
import { useTheme } from './composables/useTheme';

// Apply the persisted/system theme before mount to prevent a flash of the
// wrong theme.
useTheme();

createApp(App).mount('#app');
