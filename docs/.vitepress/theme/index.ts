import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import AiPromptCard from "./components/AiPromptCard.vue";
import DocDiagram from "./components/DocDiagram.vue";
import HomePage from "./components/HomePage.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("HomePage", HomePage);
    app.component("DocDiagram", DocDiagram);
    app.component("AiPromptCard", AiPromptCard);
  },
} satisfies Theme;
