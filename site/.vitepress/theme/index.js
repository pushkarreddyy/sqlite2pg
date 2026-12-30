import DefaultTheme from 'vitepress/theme';
import DdlPlayground from './DdlPlayground.vue';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DdlPlayground', DdlPlayground);
  },
};
