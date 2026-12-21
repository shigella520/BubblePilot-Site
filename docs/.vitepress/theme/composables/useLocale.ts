import { computed } from "vue";
import { useData, withBase } from "vitepress";

export function useLocale() {
  const { localeIndex } = useData();
  const en = computed(() => localeIndex.value === "en");
  const t = (zh: string, english: string) => en.value ? english : zh;
  const localPath = (path: string) => withBase((en.value ? "/en" : "") + path);
  const groupName = (name: string) => t(name, name === "幸福小窝" ? "Family" : "Trail Club");
  return { en, t, localPath, groupName };
}
