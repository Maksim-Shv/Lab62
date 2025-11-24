import { defineStore } from "pinia";
import { ref } from "vue";

export const useThemeStore = defineStore("theme", () => {
  const currentTheme = ref<string>("light");

  // тема из ЛокалСтор.
  const loadTheme = () => {
    const savedTheme = localStorage.getItem("microblog-theme");
    if (savedTheme) {
      currentTheme.value = savedTheme;
      applyTheme(savedTheme);
    }
  };

  // тема
  const applyTheme = (theme: string) => {
    document.documentElement.setAttribute("data-theme", theme);
  };

  // Изм.темы
  const setTheme = (theme: string) => {
    currentTheme.value = theme;
    localStorage.setItem("microblog-theme", theme);
    applyTheme(theme);
  };

  // перекл темы
  const toggleTheme = () => {
    const newTheme = currentTheme.value === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  // Инит. при создании Стор.
  loadTheme();

  return {
    currentTheme,
    setTheme,
    toggleTheme,
  };
});
