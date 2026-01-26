export type ExpiryLimit =
  | "2 weeks"
  | "1 month"
  | "3 months"
  | "6 months"
  | "1 year"
  | "never"

export const calculateExpiry = (
  startDate: Date,
  expiryLimit: ExpiryLimit
): Date | null => {
  if (expiryLimit === "never") return null

  const end = new Date(startDate)

  switch (expiryLimit) {
    case "2 weeks":
      end.setDate(end.getDate() + 14)
      break
    case "1 month":
      end.setMonth(end.getMonth() + 1)
      break
    case "3 months":
      end.setMonth(end.getMonth() + 3)
      break
    case "6 months":
      end.setMonth(end.getMonth() + 6)
      break
    case "1 year":
      end.setFullYear(end.getFullYear() + 1)
      break
    default:
      throw new Error("Invalid expiry limit")
  }

  return end
}
