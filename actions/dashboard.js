"use server";

// Frontend-only local run: use mock data and skip auth
import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const serializeTransaction = (obj) => {
  const serialized = { ...obj };
  if (obj.balance) {
    serialized.balance = obj.balance.toNumber();
  }
  if (obj.amount) {
    serialized.amount = obj.amount.toNumber();
  }
  return serialized;
};

export async function getUserAccounts() {
  try {
    // Attempt real DB; if mock, return demo data
    const accounts = await db.account.findMany?.({
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { transactions: true } } },
    }).catch?.(() => []);

    if (Array.isArray(accounts) && accounts.length > 0) {
      return accounts.map(serializeTransaction);
    }

    // Demo accounts for frontend-only view
    return [
      {
        id: "demo-acc-1",
        name: "Primary Account",
        type: "CURRENT",
        balance: 1200,
        isDefault: true,
        _count: { transactions: 3 },
      },
      {
        id: "demo-acc-2",
        name: "Savings",
        type: "SAVINGS",
        balance: 5600,
        isDefault: false,
        _count: { transactions: 2 },
      },
    ];
  } catch (_) {
    return [];
  }
}

export async function createAccount(data) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    // Get request data for ArcJet
    // const req = await request();

    // // Check rate limit
    // const decision = await aj.protect(req, {
    //   userId,
    //   requested: 1, // Specify how many tokens to consume
    // });

    // if (decision.isDenied()) {
    //   if (decision.reason.isRateLimit()) {
    //     const { remaining, reset } = decision.reason;
    //     console.error({
    //       code: "RATE_LIMIT_EXCEEDED",
    //       details: {
    //         remaining,
    //         resetInSeconds: reset,
    //       },
    //     });

    //     throw new Error("Too many requests. Please try again later.");
    //   }

    //   throw new Error("Request blocked");
    // }

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    // Convert balance to float before saving
    const balanceFloat = parseFloat(data.balance);
    if (isNaN(balanceFloat)) {
      throw new Error("Invalid balance amount");
    }

    // Check if this is the user's first account
    const existingAccounts = await db.account.findMany({
      where: { userId: user.id },
    });

    // If it's the first account, make it default regardless of user input
    // If not, use the user's preference
    const shouldBeDefault =
      existingAccounts.length === 0 ? true : data.isDefault;

    // If this account should be default, unset other default accounts
    if (shouldBeDefault) {
      await db.account.updateMany({
        where: { userId: user.id, isDefault: true },
        data: { isDefault: false },
      });
    }

    // Create new account
    const account = await db.account.create({
      data: {
        ...data,
        balance: balanceFloat,
        userId: user.id,
        isDefault: shouldBeDefault, // Override the isDefault based on our logic
      },
    });

    // Serialize the account before returning
    const serializedAccount = serializeTransaction(account);

    revalidatePath("/dashboard");
    return { success: true, data: serializedAccount };
  } catch (error) {
    throw new Error(error.message);
  }
}

export async function getDashboardData() {
  try {
    const transactions = await db.transaction.findMany?.({
      orderBy: { date: "desc" },
    }).catch?.(() => []);
    if (Array.isArray(transactions) && transactions.length > 0) {
      return transactions.map(serializeTransaction);
    }
  } catch (_) {}

  // Demo transactions
  return [
    { id: "t1", type: "INCOME", amount: 800, description: "Salary", date: new Date(), category: "Income" },
    { id: "t2", type: "EXPENSE", amount: 120, description: "Team Lunch", date: new Date(), category: "Food" },
    { id: "t3", type: "EXPENSE", amount: 40, description: "Taxi", date: new Date(), category: "Travel" },
  ];
}