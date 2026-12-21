export interface Scenario {
  id: "media" | "home" | "schedule" | "radio" | "memory";
  label: string;
  tab: string;
  color: string;
  group: "幸福小窝" | "周末徒步群";
  headline: string;
  summary: string;
  bubbles: {
    from: "我" | "小泡" | "妈妈" | "阿哲" | "林晓";
    time?: string;
    text: string;
    attachment?: "voice" | "route" | "radio";
  }[];
  steps: [string, string][];
  permission: string;
  guide: string;
}

const mediaGuide = "/guide/smart-home-and-media";
const memoryGuide = "/guide/memory-and-schedules";

export const scenarios: Scenario[] = [
  {
    id: "media",
    label: "家庭影音库",
    tab: "影音",
    color: "#236ae8",
    group: "幸福小窝",
    headline: "发条语音，订好周末的电影",
    summary: "家人只要说出片名，小泡就能查片库。还没入库的电影，确认后再加入订阅。",
    bubbles: [
      { from: "妈妈", time: "今天 19:42", attachment: "voice", text: "周末想看《星际远航》，家里有吗？" },
      { from: "小泡", text: "还没入库。是今年刚上映的那部科幻片吗？" },
      { from: "我", text: "对，帮我们订上吧！" },
      { from: "小泡", text: "已订阅《星际远航》（2026）。入库后，打开客厅电视的 Jellyfin 就能看。" },
    ],
    steps: [
      ["语音转写", "从妈妈的语音中识别片名，在片库里核对年份。"],
      ["MoviePilot", "确认版本后创建订阅，把结果发回家庭群。"],
    ],
    permission: "家庭群可查片和订阅，不能删除影片。",
    guide: mediaGuide + "#_2-moviepilot-私人影音库",
  },
  {
    id: "home",
    label: "智能家居",
    tab: "家居",
    color: "#c76508",
    group: "幸福小窝",
    headline: "出门在外，也能看看家里",
    summary: "问一句就能知道空调有没有关、客厅热不热。想知道窗户什么时候关的，也能查历史记录。",
    bubbles: [
      { from: "我", time: "今天 08:35", text: "早上走得急，卧室空调关了吗？客厅热不热？" },
      { from: "小泡", text: "卧室空调已关。客厅现在 24.5°C，湿度 56%。" },
      { from: "我", text: "那阳台的窗户呢？" },
      { from: "小泡", text: "阳台窗户在早上 8:12 关上了，之后一直没打开。" },
    ],
    steps: [
      ["Home Assistant", "按房间匹配设备，读取空调状态和温湿度。"],
      ["历史记录", "查询窗户传感器最近一次状态变化。"],
    ],
    permission: "家居插件只读，门锁和摄像头默认被过滤。",
    guide: mediaGuide + "#_1-home-assistant-智能家居",
  },
  {
    id: "schedule",
    label: "周期提醒",
    tab: "提醒",
    color: "#7950cf",
    group: "幸福小窝",
    headline: "每周五，准时约全家选片",
    summary: "在群里约好时间和内容。每次提醒前，小泡都会查一遍片库，把这周新到的电影一起发来。",
    bubbles: [
      { from: "我", time: "周二 20:15", text: "每周五傍晚 6 点提醒大家选片，顺便看看这周新到了什么。" },
      { from: "小泡", text: "记下了，每周五 18:00 在这里发本周新片和选片提醒。" },
      { from: "小泡", time: "周五 18:00", text: "周末电影夜来啦！这周新到了《星际远航》和《小岛来信》，想看哪部？" },
      { from: "妈妈", text: "投《星际远航》一票！" },
    ],
    steps: [
      ["定时任务", "按群聊所在时区设置每周五 18:00 提醒。"],
      ["MoviePilot", "到点查询最近入库的影片，整理成选片清单。"],
    ],
    permission: "提醒沿用当前聊天的权限，可以随时暂停或改期。",
    guide: memoryGuide + "#自然语言定时任务与电台日报",
  },
  {
    id: "radio",
    label: "语音日报",
    tab: "日报",
    color: "#cd3878",
    group: "周末徒步群",
    headline: "一天的群聊，路上听完",
    summary: "把散在聊天里的集合时间、路线和待办整理成一段语音。选好粤语音色，还能用熟悉的口吻播报。",
    bubbles: [
      { from: "小泡", time: "今天 00:02", text: "早唞！今日倾咗 146 条消息。星期六朝早八点，北山地铁站 A 出口集合。记得带雨褛呀！", attachment: "radio" },
      { from: "阿哲", text: "昨晚睡得早，路上听完就跟上了。" },
      { from: "我", text: "收到，周六见！" },
    ],
    steps: [
      ["聊天归档", "汇总当天群成员的发言，提取约定和待办。"],
      ["ParrotBox", "用粤语稿生成语音，把分享链接发回原群。"],
    ],
    permission: "分享页可能对外可见，发布前请先确认内容范围。",
    guide: memoryGuide + "#定时日报与粤语电台播报模板",
  },
  {
    id: "memory",
    label: "长期记忆与沙箱",
    tab: "记忆",
    color: "#008571",
    group: "周末徒步群",
    headline: "看懂路线，也记得大家的偏好",
    summary: "发来一张路线图，小泡就能估算爬升，再结合本群记下的饮食偏好，列出这次徒步的补给。",
    bubbles: [
      { from: "林晓", time: "今天 14:20", attachment: "route", text: "北山环线 · 海拔剖面图" },
      { from: "林晓", text: "这次爬升大吗？帮忙列份补给清单吧。" },
      { from: "小泡", text: "全程 14.2 公里，估计累计爬升 780 米。第 6 到 9 公里最陡。\n\n带上水、电解质粉和饭团。阿哲不吃花生，给他单独备一份水果吧。" },
    ],
    steps: [
      ["OpenSandbox", "在隔离环境里根据图中采样点估算累计爬升。"],
      ["群聊记忆", "读取本群的饮食偏好，调整补给建议。"],
    ],
    permission: "每个群独立保存偏好，管理员可查看历史版本。",
    guide: memoryGuide + "#角色结构化记忆-role-memory",
  },
];
