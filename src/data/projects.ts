// Shown as cards on /projects; each card opens a pop-up with the sections. resumeEntryId names the Experience entry whose Explore project link opens it.
export const projects = [
  {
    slug: "riven-market", title: "Riven Market", resumeEntryId: "riven-market", year: "2026",
    tagline: "Fair prices for a player-run market.",
    intro: "Fair prices for a player-run market. A solo, full-stack pricing tool for Warframe Riven mods.",
    technologies: ["React", "TypeScript", "TanStack Query", "Python", "Flask"],
    repo: "https://github.com/MauricioCallahan/Riven-Market", repoLabel: "View the code on GitHub",
    sections: [
      { title: "The problem", paragraphs: ["Riven mods on Warframe.market are listed at whatever price sellers like. Two nearly identical rolls can ask 8,000p and 2,000p, so a buyer can’t tell what one is really worth."] },
      { title: "What I built", paragraphs: ["A React and Flask tool that compares live auctions with similar rolls, trusts validated bids over asking prices, and returns a price range with a confidence rating."] },
    ],
  },
  {
    slug: "promptling", title: "Promptling", resumeEntryId: "promptling", year: "2026",
    tagline: "A small desktop companion for Windows that lets you chat with Claude from anywhere.",
    intro: "A small desktop companion for Windows that lets you chat with Claude from anywhere.",
    technologies: ["Electron", "TypeScript", "Claude Code", "Playwright"],
    repo: "https://github.com/MauricioCallahan/Promptling", repoLabel: "View the code on GitHub",
    sections: [
      { title: "The problem", paragraphs: ["Asking a quick question meant opening a browser or a full app and losing your place in whatever you were working on."] },
      { title: "What I built", paragraphs: ["A small Windows companion. One shortcut opens a chat over your work. It runs Claude Code in the background on your existing plan, so there’s no API key, and chats stay on your PC."] },
    ],
  },
  {
    slug: "radar-pose", title: "Radar Pose", resumeEntryId: "pose-detection", year: "2026",
    tagline: "Body position detector from radar, no camera.",
    intro: "Body position detector from radar, no camera. A four-person class project in machine learning.",
    technologies: ["Python", "PyTorch", "NumPy"],
    repo: "https://github.com/joshakaw/CSE486-PoseDetection", repoLabel: "View the team’s code on GitHub",
    sections: [
      { title: "The problem", paragraphs: ["Radar keeps people private, but its heatmaps don’t look like a person. A model has to find 17 body joints in noisy, low-detail signals."] },
      { title: "What we built", paragraphs: ["A custom CNN and a modified ResNet-18, trained on MMVR radar frames with one heatmap target per joint. The best model reached 0.931 PCK@5% on a 200-sample subset."] },
      { title: "My contributions", paragraphs: ["I made training stable: cleaning bad values in the radar input, adding batch normalization, and making the joint output numerically stable."] },
    ],
  },
];

export type Project = (typeof projects)[number];

export const projectHref = (slug: string) => `/projects#${slug}`;
