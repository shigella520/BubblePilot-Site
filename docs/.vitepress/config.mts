import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type DefaultTheme, type HeadConfig } from "vitepress";

const rawBase = process.env.SITE_BASE?.trim() || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;
const siteUrl = new URL(base, "https://bubblepilot-doc.jianyutan.com");
const description = "把全家的 AI 助手装进 iMessage。通过 BlueBubbles 在自己的服务器上连接智能家居、私人影音库和群聊日报。";
const enDescription = "A self-hosted assistant for iMessage. Connect BlueBubbles to Home Assistant and your media library, schedule recaps and set permissions for each chat.";

function navigation(en: boolean): DefaultTheme.Config {
  const home = en ? "/en/" : "/";
  const guide = (slug: string, zh: string, english: string) => ({
    text: en ? english : zh, link: home + "guide/" + slug,
  });
  return {
    nav: [
      { text: en ? "Demos" : "使用场景", link: home + "#scenarios" },
      {
        text: en ? "Features" : "功能介绍",
        items: [
          { text: en ? "Admin console" : "控制台", link: home + "#why-bubblepilot" },
          { text: en ? "Plugins and permissions" : "插件与权限", link: home + "#permissions" },
        ],
      },
      { text: en ? "Quick start" : "快速部署", link: home + "guide/quickstart" },
      { text: en ? "Guides" : "使用文档", link: home + "guide/" },
      { text: en ? "Changelog" : "更新日志", link: home + "changelog" },
    ],
    sidebar: [
      {
        text: en ? "Getting started" : "认识与部署",
        items: [
          guide("", "什么是 BubblePilot", "What is BubblePilot?"),
          guide("quickstart", "10 分钟快速部署", "Quick start"),
          guide("bluebubbles", "BlueBubbles 与 iMessage 接入", "BlueBubbles and iMessage"),
        ],
      },
      {
        text: en ? "Integrations" : "插件进阶配置教程",
        items: [
          guide("plugins-and-permissions", "插件总览与三色硬权限", "Plugins and permissions"),
          guide("smart-home-and-media", "智能家居与私人影音库", "Home Assistant and MoviePilot"),
          guide("advanced-plugins", "沙箱、生图、ParrotBox 与网页抓取", "Sandbox, images, audio and web"),
        ],
      },
      {
        text: en ? "Memory and privacy" : "记忆、定时与安全",
        items: [
          guide("memory-and-schedules", "角色长期记忆与电台日报", "Memory and schedules"),
          guide("security-and-privacy", "本地私有部署与安全边界", "Security and privacy"),
        ],
      },
    ],
    footer: {
      message: en ? "Open source · MIT license · Self-hosted" : "MIT 开源 · 支持自托管",
      copyright: "Copyright © 2026 BubblePilot",
    },
  };
}

export default defineConfig({
  title: "BubblePilot",
  lang: "zh-CN",
  description,
  base,
  appearance: { initialValue: "light" },
  cleanUrls: true,
  lastUpdated: true,
  locales: {
    root: {
      label: "简体中文", lang: "zh-CN",
      themeConfig: {
        ...navigation(false),
        returnToTopLabel: "返回顶部",
        sidebarMenuLabel: "目录",
        langMenuLabel: "切换语言",
        outline: { label: "本页目录", level: [2, 3] },
        docFooter: { prev: "上一篇", next: "下一篇" },
        darkModeSwitchLabel: "切换外观",
        lightModeSwitchTitle: "切换到浅色模式",
        darkModeSwitchTitle: "切换到深色模式",
        lastUpdatedText: "最后更新于",
      },
    },
    en: {
      label: "English", lang: "en", description: enDescription,
      themeConfig: navigation(true),
    },
  },
  head: [
    ["link", { rel: "icon", type: "image/png", href: `${base}bubblepilot-icon.png` }],
    ["meta", { name: "theme-color", content: "#fbfbfd" }],
  ],
  transformHead({ pageData, title, description }): HeadConfig[] {
    if (pageData.isNotFound) return [];
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");
    const en = path.startsWith("en/");
    const slug = path.replace(/^en\//, "");
    const url = new URL(path, siteUrl).href;
    const image = new URL(en ? "share-en.jpg" : "share-zh.jpg", siteUrl).href;
    const alt = en ? "BubblePilot looks up the family’s dim sum plans in iMessage and confirms the pickup time." : "小泡在 iMessage 家庭群里找回饮茶时间和接送安排。";
    const og = (property: string, content: string): HeadConfig => ["meta", { property: "og:" + property, content }];
    const card = (name: string, content: string): HeadConfig => ["meta", { name: "twitter:" + name, content }];
    return [
      ["link", { rel: "canonical", href: url }],
      ["link", { rel: "alternate", hreflang: "zh-CN", href: new URL(slug, siteUrl).href }],
      ["link", { rel: "alternate", hreflang: "en", href: new URL("en/" + slug, siteUrl).href }],
      og("site_name", "BubblePilot"), og("type", "website"), og("url", url),
      og("locale", en ? "en_US" : "zh_CN"), og("locale:alternate", en ? "zh_CN" : "en_US"),
      og("title", title), og("description", description),
      og("image", image), og("image:width", "1200"), og("image:height", "630"),
      og("image:type", "image/jpeg"), og("image:alt", alt),
      card("card", "summary_large_image"), card("title", title), card("description", description),
      card("image", image), card("image:alt", alt),
    ];
  },
  vite: { plugins: [tailwindcss()] },
  themeConfig: {
    logo: "/bubblepilot-icon.png",
    outline: { level: [2, 3] },
    socialLinks: [{ icon: "github", link: "https://github.com/shigella520/BubblePilot" }],
    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
              modal: {
                noResultsText: "未找到相关内容",
                resetButtonTitle: "清除搜索条件",
                footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
              },
            },
          },
        },
      },
    },
  },
});
