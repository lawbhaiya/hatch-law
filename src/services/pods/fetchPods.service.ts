import { prisma } from "../../lib/prisma.js"
import { PodVisibility } from "@prisma/client"

// db call to fetch all pods (public pods + private pods where user is a member)
export const fetchAllPodsService = async (userId?: string) => {
  return prisma.pod.findMany({
    where: {
      OR: [
        // Public pods → everyone can see
        {
          visibility: PodVisibility.public,
        },

        // Private pods → only if user is a member
        ...(userId
          ? [
              {
                visibility: PodVisibility.private,
                members: {
                  some: {
                    userId,
                  },
                },
              },
            ]
          : []),
      ],
    },

    include: {
      members: {
        select: {
          userId: true,
          role: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  })
}

// db call to fetch all public pods
export const fetchPublicPods = async () => {
  return prisma.pod.findMany({
    where:{
      visibility: "public",
    },
     include: {
      members: {
        select: {
          userId: true,
          role: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

// db call to fetch all private pods
export const fetchPrivatePods = async () => {
  return prisma.pod.findMany({
    where: {
      visibility: "private",
    },
    include: {
      members: {
        select: {
          userId: true,
          role: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

// db call to fetch pods for a specific user
export const fetchMyPods = async (userId: string) => {
  return prisma.pod.findMany({
    where: {
      members: {
        some: {
          userId,
        },
      },
    },
    include: {
      members: {
        select: {
          userId: true,
          role: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}
