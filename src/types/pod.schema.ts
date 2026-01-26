export interface Pod {
  uuid: string
  name: string
  description: string
  category: string
  tags: string[]

  visibility: "public" | "private"
  status: "active" | "archived" | "expired"

  maxMembers: number
  currentMembers: number

  accountabilityPeriod: {
    startDate: string
    endDate: string
    cadence: "daily" | "weekly" | "custom"
  }

  createdBy: string
  createdAt: string

  podPfp?: string
  coverImage?: string

  joinPolicy: "open" | "approval" | "invite_only"

  activityScore: number
}

