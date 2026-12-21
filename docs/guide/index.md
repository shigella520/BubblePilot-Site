<script setup>
import { withBase } from 'vitepress'
import { ArrowUpRight, MessageCircle, Server } from 'lucide-vue-next'
</script>

# 什么是 BubblePilot

BubblePilot 是一个自托管的 iMessage 家庭助手。家人用「信息」发文字、语音或图片，你在自己的服务器上配置工作流，决定哪些群聊可以查询设备、订阅电影或生成日报。

<div class="guide-start">
  <a :href="withBase('/guide/quickstart')">
    <Server /><strong>部署 BubblePilot</strong>
    <span>准备服务器和数据库</span><ArrowUpRight />
  </a>
  <a :href="withBase('/guide/bluebubbles')">
    <MessageCircle /><strong>接入 iMessage</strong>
    <span>用测试聊天验证收发</span><ArrowUpRight />
  </a>
</div>

## 一条消息的旅程

比如你在家庭群问「周末想看的电影入库了吗？」。

1. Mac 上的 [BlueBubbles](https://bluebubbles.app/) 收到消息，通过 Webhook 通知 BubblePilot。
2. BubblePilot 识别聊天，检查监听设置和工作流，并加载这个群的记忆与授权工具。
3. 助手通过 MoviePilot 查询片库，把结果发回原群。你可以在控制台查看执行轨迹。

<DocDiagram
  type="architecture"
  caption="BlueBubbles 负责收发，BubblePilot 负责归档、工作流和授权。"
/>

## 选一个场景开始

| 想做什么 | 阅读指南 |
| --- | --- |
| 查家里的温湿度，看看灯有没有关 | [Home Assistant 只读查询](/guide/smart-home-and-media#_1-home-assistant-智能家居) |
| 搜索片库，订阅想看的电影 | [MoviePilot 影音库](/guide/smart-home-and-media#_2-moviepilot-私人影音库) |
| 让助手记住约定，每天整理语音日报 | [角色记忆与定时任务](/guide/memory-and-schedules) |
| 分析附件、画图或提炼网页内容 | [进阶插件配置](/guide/advanced-plugins) |
| 允许家人订阅，限制删除操作 | [插件与权限](/guide/plugins-and-permissions) |

## 数据保存在什么地方？

BubblePilot 在你管理的 PostgreSQL 中保存聊天归档、工作流、记忆和执行记录。你负责服务器更新、访问控制和备份。使用外部模型、转写或分享服务时，部分消息、附件和生成内容可能会发送给相应的服务商。

第一次启用群聊之前，建议先阅读[部署与隐私说明](/guide/security-and-privacy)，再用测试聊天验证权限。
