import React, { useState } from 'react';
import { Coffee, Star, Wallet, Clock, ShoppingBag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import MenuView from './MenuView';
import OrderHistory from './OrderHistory';
import WalletManagement from './WalletManagement';
import FeedbackForm from './FeedbackForm';

const StudentDashboard: React.FC = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('menu');
  const { currentUser, orders } = state;

  const userOrders = orders.filter(order => order.userId === currentUser?.id);
  const activeOrders = userOrders.filter(order => 
    ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
  );

  const tabs = [
    { id: 'menu', name: 'Menu', icon: Coffee },
    { id: 'orders', name: 'My Orders', icon: ShoppingBag },
    { id: 'wallet', name: 'Wallet', icon: Wallet },
    { id: 'feedback', name: 'Feedback', icon: Star },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'menu':
        return <MenuView />;
      case 'orders':
        return <OrderHistory />;
      case 'wallet':
        return <WalletManagement />;
      case 'feedback':
        return <FeedbackForm />;
      default:
        return <MenuView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {currentUser?.name}
              </h1>
              <p className="text-gray-600">
                {currentUser?.studentId && `Student ID: ${currentUser.studentId}`}
                {currentUser?.department && ` • ${currentUser.department}`}
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="bg-blue-50 px-4 py-3 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Wallet className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-gray-600">Wallet Balance</span>
                </div>
                <p className="text-xl font-bold text-blue-600">
                  ₹{currentUser?.wallet.toFixed(2)}
                </p>
              </div>
              
              {activeOrders.length > 0 && (
                <div className="bg-orange-50 px-4 py-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-orange-600" />
                    <span className="text-sm text-gray-600">Active Orders</span>
                  </div>
                  <p className="text-xl font-bold text-orange-600">
                    {activeOrders.length}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;