import type { Scenario } from "./scenarios";

export const englishScenarios: Scenario[] = [
  {
    id: "media", label: "Media library", tab: "Movies", color: "#236ae8", group: "幸福小窝",
    headline: "Movie night starts with a voice note",
    summary: "Ask about a movie. If it’s missing, confirm the title and year before adding a subscription.",
    bubbles: [
      { from: "妈妈", time: "Today 7:42 PM", attachment: "voice", text: "Do we have Starbound for this weekend?" },
      { from: "小泡", text: "Not yet. The new sci-fi one?" },
      { from: "我", text: "Yep, add it please!" },
      { from: "小泡", text: "Subscribed to Starbound (2026). It’ll show up in Jellyfin when it arrives." },
    ],
    steps: [
      ["Transcription", "Extract the title from Mom’s voice note."],
      ["MoviePilot", "Check the library, then subscribe after confirmation."],
    ],
    permission: "Family can search and subscribe. Only the admin can delete.",
    guide: "/guide/smart-home-and-media#moviepilot",
  },
  {
    id: "home", label: "Smart home", tab: "Home", color: "#c76508", group: "幸福小窝",
    headline: "Did I leave the AC on?",
    summary: "Check the temperature on your way out or ask when a window was last closed.",
    bubbles: [
      { from: "我", time: "Today 8:35 AM", text: "Did I leave the AC on? How warm is it?" },
      { from: "小泡", text: "The bedroom AC is off. It’s 24.5°C with 56% humidity in the living room." },
      { from: "我", text: "And the balcony window?" },
      { from: "小泡", text: "Closed at 8:12 AM. It hasn’t opened since." },
    ],
    steps: [
      ["Home Assistant", "Match the room to its sensors and read their states."],
      ["History", "Look up the last change on the window sensor."],
    ],
    permission: "Read-only. Locks and cameras are filtered out by default.",
    guide: "/guide/smart-home-and-media#home-assistant",
  },
  {
    id: "schedule", label: "Reminders", tab: "Plans", color: "#7950cf", group: "幸福小窝",
    headline: "A Friday reminder with fresh picks",
    summary: "Set a recurring reminder in chat. Each week, the assistant checks for new arrivals before it sends the message.",
    bubbles: [
      { from: "我", time: "Tue 8:15 PM", text: "Every Friday at 6, remind us to pick a movie. Include what’s new." },
      { from: "小泡", text: "I’ll post new arrivals here Fridays at 6 PM." },
      { from: "小泡", time: "Fri 6:00 PM", text: "Movie night! Starbound and Island Mail just came in. Votes?" },
      { from: "妈妈", text: "Starbound!" },
    ],
    steps: [
      ["Schedule", "Use Friday at 6 PM in the chat’s time zone."],
      ["MoviePilot", "List recent additions when the reminder runs."],
    ],
    permission: "The task uses this chat’s permissions. Pause or reschedule anytime.",
    guide: "/guide/memory-and-schedules#schedules",
  },
  {
    id: "radio", label: "Audio recap", tab: "Recap", color: "#cd3878", group: "周末徒步群",
    headline: "Catch up on your commute",
    summary: "Turn a busy group chat into a short audio update with meeting times, routes and things to bring.",
    bubbles: [
      { from: "小泡", time: "Today 12:02 AM", text: "146 messages today. Meet at North Station, Exit A, at 8 AM Saturday. Bring a raincoat!", attachment: "radio" },
      { from: "阿哲", text: "Listened on the train. All caught up." },
      { from: "我", text: "See you Saturday!" },
    ],
    steps: [
      ["Chat archive", "Find plans and tasks in the day’s messages."],
      ["ParrotBox", "Narrate the recap and post a link in the chat."],
    ],
    permission: "A shared page may be public. Check what it contains first.",
    guide: "/guide/memory-and-schedules#audio-recap",
  },
  {
    id: "memory", label: "Chat memory", tab: "Memory", color: "#008571", group: "周末徒步群",
    headline: "Pack for the trail and the group",
    summary: "Share an elevation chart and ask for a packing list based on the route and the group’s food preferences.",
    bubbles: [
      { from: "林晓", time: "Today 2:20 PM", attachment: "route", text: "North Loop · Elevation" },
      { from: "林晓", text: "How steep is it? What should we pack?" },
      { from: "小泡", text: "14.2 km with about 780 m of climbing. Km 6–9 are steepest.\n\nBring water, electrolytes and rice balls. Pack fruit for Sam, who avoids peanuts." },
    ],
    steps: [
      ["OpenSandbox", "Estimate the climb using points from the chart."],
      ["Chat memory", "Check food preferences saved in this group."],
    ],
    permission: "Notes stay separate by chat. Admins can review earlier versions.",
    guide: "/guide/memory-and-schedules#memory",
  },
];
