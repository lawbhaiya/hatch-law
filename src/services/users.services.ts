// business logic to manage users : fetching user data, updating profiles, etc.

import { prisma } from "../lib/prisma.js"

export async function getUserById(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            username: true,
            avatarUrl: true,
            createdAt: true,
        },
    })
    return user
}

export async function updateUserProfile(userId: string, data: { username?: string; avatarUrl?: string }) {
    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data,
        select: {
            id: true,
            email: true,
            username: true,
            avatarUrl: true,
            createdAt: true,
        },
    })
    return updatedUser
}
export async function deleteUserAccount(userId: string) {
    await prisma.user.delete({
        where: { id: userId },
    })
}
export async function getUserProfileById(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            username: true,
            avatarUrl: true,
            createdAt: true,
        },
    })
    return user
}