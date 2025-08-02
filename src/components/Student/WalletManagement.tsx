import React, { useState } from 'react';
import { CreditCard, DollarSign, TrendingUp, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const WalletManagement: React.FC = () => {
  const { state, dispatch } = useApp();
  const { currentUser, walletTransactions } = state;
  const [rechargeAmount, setRechargeAmount] = useState<string>('');

  const userTransactions = walletTransactions
    .filter(txn => txn.userId === currentUser?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const quickAmounts = [10, 25, 50, 100];

  const handleRecharge = (amount: number) => {
    if (!currentUser || amount <= 0) return;

    const updatedUser = {
      ...currentUser,
      wallet: currentUser.wallet + amount,
    };

    const transaction = {
      id: `txn_${Date.now()}`,
      userId: currentUser.id,
      amount,
      type: 'credit' as const,
      description: 'Wallet Recharge',
      date: new Date(),
    };

    dispatch({ type: 'UPDATE_USER', payload: updatedUser });
    dispatch({ type: 'ADD_WALLET_TRANSACTION', payload: transaction });
    setRechargeAmount('');
  };

  const handleCustomRecharge = () => {
    const amount = parseFloat(rechargeAmount);
    if (amount > 0) {
      handleRecharge(amount);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet Balance Card */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <CreditCard className="h-6 w-6" />
            </div>
            <TrendingUp className="h-6 w-6 opacity-75" />
          </div>
          <h3 className="text-lg font-medium opacity-90">Current Balance</h3>
          <p className="text-4xl font-bold">₹{currentUser?.wallet.toFixed(2)}</p>
        </div>

        {/* Quick Recharge */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Recharge Wallet</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Quick Recharge
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {quickAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleRecharge(amount)}
                    className="bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg p-4 text-center transition-colors"
                  >
                    <DollarSign className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                    <span className="font-semibold text-gray-900">₹{amount}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Custom Amount
              </label>
              <div className="flex space-x-3">
                <div className="flex-1">
                  <input
                    type="number"
                    value={rechargeAmount}
                    onChange={(e) => setRechargeAmount(e.target.value)}
                    placeholder="Enter amount"
                    min="1"
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={handleCustomRecharge}
                  disabled={!rechargeAmount || parseFloat(rechargeAmount) <= 0}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Recharge
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Transaction History</h3>
        
        {userTransactions.length === 0 ? (
          <div className="text-center py-8">
            <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {userTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${
                    transaction.type === 'credit' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {transaction.type === 'credit' ? (
                      <ArrowUpCircle className="h-5 w-5" />
                    ) : (
                      <ArrowDownCircle className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {transaction.description}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(transaction.date).toLocaleDateString()} at{' '}
                      {new Date(transaction.date).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'credit' 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }`}>
                    {transaction.type === 'credit' ? '+' : '-'}
                    ₹{Math.abs(transaction.amount).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletManagement;