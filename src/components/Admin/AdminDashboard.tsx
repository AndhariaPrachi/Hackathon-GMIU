import React, { useState, useMemo } from 'react';
import {
  Users,
  ShoppingBag,
  Star,
  Menu as MenuIcon,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import MenuManagement from './MenuManagement';
import OrderManagement from './OrderManagement';
import UserManagement from './UserManagement';
import FeedbackManagement from './FeedbackManagement';

const AdminOverview = ({ users, orders, totalUsers, totalOrders, pendingOrders, totalRevenue }) => (
  <div className="space-y-8">
    <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>

    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Total Users', value: totalUsers, icon: <Users className="h-6 w-6 text-blue-600" />, bg: 'bg-blue-100' },
        { label: 'Total Orders', value: totalOrders, icon: <ShoppingBag className="h-6 w-6 text-green-600" />, bg: 'bg-green-100' },
        { label: 'Pending Orders', value: pendingOrders, icon: <Clock className="h-6 w-6 text-orange-600" />, bg: 'bg-orange-100' },
        { label: 'Total Revenue', value: `₹${totalRevenue.toFixed(2)}`, icon: <TrendingUp className="h-6 w-6 text-purple-600" />, bg: 'bg-purple-100' },
      ].map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
            <div className={`${stat.bg} p-3 rounded-lg`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Recent Orders */}
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
      {orders.length === 0 ? (
        <p className="text-gray-500">No recent orders available.</p>
      ) : (
        <div className="space-y-4">
          {orders.slice(0, 5).map((order) => {
            const user = users.find(u => u.id === order.userId);
            return (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Order #{order.id?.slice(-6)}</p>
                  <p className="text-sm text-gray-600">{user?.name || 'Unknown User'}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₹{(order.total || 0).toFixed(2)}</p>
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${
                      order.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'pending'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
);

const AdminDashboard = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const { users = [], orders = [], feedback = [] } = state;

  const totalUsers = useMemo(() => users.filter(u => u.role !== 'admin').length, [users]);
  const totalOrders = useMemo(() => orders.length, [orders]);
  const pendingOrders = useMemo(
    () => orders.filter(o => ['pending', 'confirmed', 'preparing'].includes(o.status)).length,
    [orders]
  );
  const totalRevenue = useMemo(
    () => orders.reduce((sum, order) => sum + (order.total || 0), 0),
    [orders]
  );

  const tabs = [
    { id: 'overview', name: 'Overview', icon: TrendingUp },
    { id: 'menu', name: 'Menu Management', icon: MenuIcon },
    { id: 'orders', name: 'Orders', icon: ShoppingBag },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'feedback', name: 'Feedback', icon: Star },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <AdminOverview
            users={users}
            orders={orders}
            totalUsers={totalUsers}
            totalOrders={totalOrders}
            pendingOrders={pendingOrders}
            totalRevenue={totalRevenue}
          />
        );
      case 'menu':
        return <MenuManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'users':
        return <UserManagement />;
      case 'feedback':
        return <FeedbackManagement />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your campus canteen operations</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-gray-200">
          <nav className="flex space-x-8 px-6" role="tablist" aria-label="Dashboard Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6">{renderContent()}</div>
      </div>
    </div>
  );
};

export default AdminDashboard;
