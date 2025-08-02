import React from 'react';
import { Users, GraduationCap, User, Wallet, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const UserManagement: React.FC = () => {
  const { state } = useApp();
  const { users, orders } = state;

  const nonAdminUsers = users.filter(user => user.role !== 'admin');
  const students = nonAdminUsers.filter(user => user.role === 'student');
  const faculty = nonAdminUsers.filter(user => user.role === 'faculty');

  const getUserOrderCount = (userId: string) => {
    return orders.filter(order => order.userId === userId).length;
  };

  const getUserTotalSpent = (userId: string) => {
    return orders
      .filter(order => order.userId === userId)
      .reduce((total, order) => total + order.total, 0);
  };

  const UserCard = ({ user }: { user: any }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-4 mb-4">
        <div className={`p-3 rounded-lg ${
          user.role === 'student' ? 'bg-blue-100' : 'bg-green-100'
        }`}>
          {user.role === 'student' ? (
            <GraduationCap className={`h-6 w-6 ${
              user.role === 'student' ? 'text-blue-600' : 'text-green-600'
            }`} />
          ) : (
            <User className="h-6 w-6 text-green-600" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-900">{user.name}</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Mail className="h-4 w-4" />
            <span>{user.email}</span>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
          user.role === 'student' 
            ? 'bg-blue-100 text-blue-800' 
            : 'bg-green-100 text-green-800'
        }`}>
          {user.role}
        </span>
      </div>

      {user.studentId && (
        <div className="mb-3">
          <p className="text-sm text-gray-600">
            <strong>Student ID:</strong> {user.studentId}
          </p>
        </div>
      )}

      {user.department && (
        <div className="mb-3">
          <p className="text-sm text-gray-600">
            <strong>Department:</strong> {user.department}
          </p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Wallet className="h-4 w-4 text-gray-500" />
          </div>
          <p className="text-sm text-gray-600">Wallet</p>
          <p className="font-semibold text-gray-900">₹{user.wallet.toFixed(2)}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Orders</p>
          <p className="font-semibold text-gray-900">{getUserOrderCount(user.id)}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Total Spent</p>
          <p className="font-semibold text-gray-900">₹{getUserTotalSpent(user.id).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
        <div className="flex items-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
            <span>Students: {students.length}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span>Faculty: {faculty.length}</span>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{nonAdminUsers.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Students</p>
              <p className="text-3xl font-bold text-gray-900">{students.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <GraduationCap className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Faculty</p>
              <p className="text-3xl font-bold text-gray-900">{faculty.length}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <User className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nonAdminUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {nonAdminUsers.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Users Yet</h3>
          <p className="text-gray-600">Registered users will appear here.</p>
        </div>
      )}
    </div>
  );
};

export default UserManagement;