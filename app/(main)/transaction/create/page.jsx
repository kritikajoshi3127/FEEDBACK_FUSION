import { getUserAccounts } from '@/actions/dashboard'
import React from 'react'
import AddTransactionForm from '../_components/transaction-form';
import { getTransaction } from '@/actions/transaction';

const AddTransactionPage = async ({searchParams}) => {
    const accounts = await getUserAccounts();
    const editId = searchParams?.edit;
    let initialData = null;
  if (editId) {
    const transaction = await getTransaction(editId);
    initialData = transaction;
  }

  const feedbackCategories = [
    { id: "performance", name: "Performance" },
    { id: "quality", name: "Quality" },
    { id: "team-management", name: "Team management" },
    { id: "process", name: "Process" },
    { id: "infrastructure", name: "Infrastructure" },
    { id: "stakeholders", name: "Stakeholders" },
    { id: "other", name: "Other" },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5">
      <div className="flex justify-center md:justify-normal mb-8">
        <h1 className="text-5xl gradient-title ">{editId?"Edit":"Add"} Feedback</h1>
      </div>
      <AddTransactionForm
         accounts={accounts}
         categories={feedbackCategories}
         editMode={!!editId}
         initialData={initialData}
      />
    </div>
  )
}

export default AddTransactionPage