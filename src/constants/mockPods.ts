import { Pod } from "../types/pod.schema.js";

export const mockPods: Pod[] = [
  {
    uuid: "pod_caa9812f",
    name: "Build MVPs in 30 Days",
    description:
      "Small group of builders shipping MVPs fast. Weekly goals, demos, and honest feedback.",
    category: "Startups",
    tags: ["startup", "mvp", "founders", "product"],

    visibility: "private",
    status: "active",

    maxMembers: 8,
    currentMembers: 5,

    accountabilityPeriod: {
      startDate: "2026-01-25",
      endDate: "2026-02-25",
      cadence: "weekly",
    },

    createdBy: "user_88921",
    createdAt: "2026-01-18T14:30:00Z",

    podPfp: null,
    coverImage: "https://cdn.app/pods/mvp-builders-cover.png",

    joinPolicy: "invite_only",
    activityScore: 78,
  },

  {
    uuid: "pod_91ab332e",
    name: "5AM Club – Daily Check-ins",
    description:
      "Wake up at 5AM, post proof, and build a solid morning routine together.",
    category: "Self Improvement",
    tags: ["discipline", "habits", "morning", "self-growth"],

    visibility: "public",
    status: "active",

    maxMembers: 15,
    currentMembers: 15,

    accountabilityPeriod: {
      startDate: "2026-01-15",
      endDate: "2026-03-15",
      cadence: "daily",
    },

    createdBy: "user_33211",
    createdAt: "2026-01-10T06:10:00Z",

    podPfp: "https://cdn.app/pods/5amclub.png",
    coverImage: null,

    joinPolicy: "approval",
    activityScore: 92,
  },

  {
    uuid: "pod_8f23a1d9",
    name: "100 Days of DSA",
    description:
      "Daily accountability pod for mastering Data Structures & Algorithms together. Share progress, doubts, and stay consistent.",
    category: "Programming",
    tags: ["dsa", "leetcode", "coding", "interviews"],

    visibility: "public",
    status: "active",

    maxMembers: 25,
    currentMembers: 18,

    accountabilityPeriod: {
      startDate: "2026-02-01",
      endDate: "2026-05-12",
      cadence: "daily",
    },

    createdBy: "user_10291",
    createdAt: "2026-01-20T10:45:00Z",

    podPfp: null,
    coverImage: null,

    joinPolicy: "open",
    activityScore: 87,
  },

  {
    uuid: "pod_arch_101",
    name: "No Social Media – January",
    description: "30-day detox from social media with daily check-ins.",
    category: "Mental Health",
    tags: ["dopamine", "focus", "detox"],

    visibility: "public",
    status: "archived",

    maxMembers: 10,
    currentMembers: 7,

    accountabilityPeriod: {
      startDate: "2025-01-01",
      endDate: "2025-01-31",
      cadence: "daily",
    },

    createdBy: "user_55121",
    createdAt: "2024-12-28T11:20:00Z",

    podPfp: null,
    coverImage: null,

    joinPolicy: "open",
    activityScore: 0,
  },
];
