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
    duration?: string;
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
    headline: "忘了片名，记得谁推荐过",
    summary: "妈妈只记得上周有人推荐过一部在海岛拍的电影。小泡先找回群里的原话，再查家里的片库。",
    bubbles: [
      { from: "妈妈", time: "今天 19:42", attachment: "voice", duration: "0:06", text: "小泡，上周你们说的那部海岛电影，家里有吗？" },
      { from: "小泡", text: "周三爸爸提过《小岛来信》。片库里还没有，要订这部吗？" },
      { from: "我", text: "对，帮我们订上吧！" },
      { from: "小泡", text: "订好了！等电影入库，就能在客厅电视上看了。" },
    ],
    steps: [
      ["语音与检索", "从语音里提取时间和线索，在本群归档中核对片名。"],
      ["MoviePilot", "查询片库，确认版本后再创建订阅。"],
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
    headline: "这一周，多用的电去哪了？",
    summary: "对比相邻两周的总电量和分路电表，找出增幅最大的设备，再按小时查看。",
    bubbles: [
      { from: "我", time: "今天 08:35", text: "过去七天怎么用了这么多电？" },
      { from: "小泡", text: "全屋从 82 度升到 118 度。热水炉从 12 度升到 41 度，占了增量的八成。" },
      { from: "我", text: "什么时候用的最多？" },
      { from: "小泡", text: "多出的 29 度里，有 23 度集中在凌晨两点到五点。可以先检查定时加热设置。" },
    ],
    steps: [
      ["Home Assistant", "读取全屋和热水炉电表的每日用量。"],
      ["分时对比", "按小时核对增量，定位值得检查的时段。"],
    ],
    permission: "需要分路用电统计。只读查询，不会修改设备设置。",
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
