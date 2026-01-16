// business logic for authentication : connecting to db, hashing passwords, generating tokens, etc.

import { prisma } from "../lib/prisma.js"
import bcrypt from "bcryptjs"

// create user with email and password
export async function createUserWithPassword(
  email: string,
  password: string,
  name: string
) {
  const existing = await prisma.user.findUnique({
    where: { email },
  })

  if (existing) {
    throw new Error("USER_ALREADY_EXISTS")
  }

  const passwordHash = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      username: name,
      password: passwordHash,
    },
  })

  // Remove password before returning user object
  const { password: _, ...userWithoutPassword } = user
  return userWithoutPassword
}

// verify user credentials
export async function verifyUserPassword(
  email: string,
  password: string
) {
  const user = await prisma.user.findUnique({
    where: { email },
  })

if (!user) {
  throw new Error("USER_NOT_FOUND")
}

if (!user.password) {
  throw new Error("USE_OAUTH_LOGIN")
}

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    throw new Error("INVALID_CREDENTIALS")
  }

  // Remove password before returning user object
  const { password: _, ...userWithoutPassword } = user
  return userWithoutPassword
}

export async function findOrCreateOAuthUser({
  provider,
  providerAccountId,
  email,
  avatarUrl,
}: {
  provider: string
  providerAccountId: string
  email?: string
  avatarUrl?: string
}) {
  // 1. Check if account exists
  const existingAccount = await prisma.account.findUnique({
    where: {
      provider_providerAccountId: {
        provider,
        providerAccountId,
      },
    },
    include: { user: true },
  })

  if (existingAccount?.user) {
    const { password: _, ...userWithoutPassword } = existingAccount.user
    return userWithoutPassword
  }

  // 2. Find or create user
  let user = email
    ? await prisma.user.findUnique({ where: { email } })
    : null

  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        username: `user_${Math.random().toString(36).slice(2, 8)}`,
        avatarUrl,
      },
    })
  }

  // 3. Link account
  await prisma.account.create({
    data: {
      provider,
      providerAccountId,
      userId: user.id,
    },
  })

  const { password: _, ...userWithoutPassword } = user
  return userWithoutPassword
}
