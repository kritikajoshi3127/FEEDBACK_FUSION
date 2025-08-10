import CreateAccountDrawer from "@/components/create-account-drawer";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import React, { Suspense } from "react";
import { getDashboardData, getUserAccounts } from "@/actions/dashboard";
import AccountCard from "./_components/account-card";
import { BudgetProgress } from "./_components/budget-progress";
import { getCurrentBudget } from "@/actions/budget";
import { DashboardOverview } from "./_components/transaction-overview";

async function DashboardPage() {
  const accounts = await getUserAccounts();
  const defaultAccount = accounts?.find((account) => account.isDefault);
  // Hide budget section per requirements; keep data fetch for compatibility if needed
  let budgetData = null;

  const transactions = await getDashboardData();
  return (
    <div className="space-y-8">
      {/* Budget Progress hidden */}
      {/* Overview */}
      <Suspense fallback={"Loading Overview..."}>
        <DashboardOverview
        accounts={accounts}
        transactions={transactions || []}
        />

      </Suspense>

      {/* Accounts Grid hidden */}
    </div>
  );
}

export default DashboardPage;
