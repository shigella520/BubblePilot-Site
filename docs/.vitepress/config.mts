import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitepress";

const rawBase = process.env.SITE_BASE?.trim() || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export default defineConfig({
  lang: "zh-CN",
  title: "BubblePilot",
  description:
    "把真正属于全家的私人 AI 装进 iMessage——自托管、简单易用、直连智能家居与私人影音库、代码级硬权限护航。",
  base,
  appearance: { initialValue: "light" },
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", type: "image/png", href: `${base}bubblepilot-icon.png` }],
    ["meta", { name: "theme-color", content: "#fbfbfd" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:title", content: "BubblePilot — 把属于全家的私人 AI，装进 iMessage" }],
    [
      "meta",
      {
        property: "og:description",
        content:
          "自托管 iMessage / BlueBubbles 家庭与个人 AI 自动化平台：简单易用、全家零门槛共用、直连 Home Assistant 智能家居与 MoviePilot/Jellyfin 私人影音库、本地私有部署与代码级硬权限。",
      },
    ],
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  themeConfig: {
    returnToTopLabel: "返回顶部",
    sidebarMenuLabel: "目录",
    logo: "/bubblepilot-icon.png",
    siteTitle: "BubblePilot",
    nav: [
      { text: "功能概览", link: "/#why-bubblepilot" },
      { text: "使用场景", link: "/#scenarios" },
      { text: "权限与插件", link: "/#permissions" },
      { text: "快速部署", link: "/guide/quickstart" },
      { text: "使用文档", link: "/guide/" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "认识与部署",
          items: [
            { text: "什么是 BubblePilot", link: "/guide/" },
            { text: "10 分钟快速部署", link: "/guide/quickstart" },
            { text: "BlueBubbles 与 iMessage 接入", link: "/guide/bluebubbles" },
          ],
        },
        {
          text: "插件进阶配置教程",
          items: [
            { text: "插件总览与三色硬权限", link: "/guide/plugins-and-permissions" },
            { text: "智能家居与私人影音库", link: "/guide/smart-home-and-media" },
            { text: "沙箱、生图、ParrotBox 与网页抓取", link: "/guide/advanced-plugins" },
          ],
        },
        {
          text: "记忆、定时与安全",
          items: [
            { text: "角色长期记忆与电台日报", link: "/guide/memory-and-schedules" },
            { text: "本地私有部署与安全边界", link: "/guide/security-and-privacy" },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/shigella520/BubblePilot" },
    ],
    search: {
      provider: "local",
      options: {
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
    outline: {
      label: "本页目录",
      level: [2, 3],
    },
    docFooter: {
      prev: "上一篇",
      next: "下一篇",
    },
    darkModeSwitchLabel: "切换外观",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    lastUpdatedText: "最后更新于",
    footer: {
      message: "MIT 开源 · 支持自托管",
      copyright: "Copyright © 2026 BubblePilot",
    },
  },
});
