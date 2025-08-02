import React, { useState } from 'react';
import { Plus, Minus, Clock, ShoppingCart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MenuItem, Order, OrderItem } from '../../types';

const MenuView: React.FC = () => {
  const { state, dispatch } = useApp();
  const { menuItems, currentUser } = state;
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'breakfast', name: 'Breakfast' },
    { id: 'lunch', name: 'Lunch' },
    { id: 'beverages', name: 'Beverages' },
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems.filter(item => item.available)
    : menuItems.filter(item => item.category === selectedCategory && item.available);

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0)
    }));
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(i => i.id === itemId);
      return total + (item?.price || 0) * quantity;
    }, 0);
  };

  const getCartItemCount = () => {
    return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  };

  const handleCheckout = () => {
    if (!currentUser || getCartItemCount() === 0) return;

    const orderItems: OrderItem[] = Object.entries(cart)
      .filter(([_, quantity]) => quantity > 0)
      .map(([itemId, quantity]) => {
        const item = menuItems.find(i => i.id === itemId)!;
        return {
          menuItemId: itemId,
          quantity,
          price: item.price,
        };
      });

    const total = getCartTotal();

    if (total > currentUser.wallet) {
      alert('Insufficient wallet balance. Please recharge your wallet.');
      return;
    }

    const newOrder: Order = {
      id: `order_${Date.now()}`,
      userId: currentUser.id,
      items: orderItems,
      total,
      status: 'pending',
      orderTime: new Date(),
      paymentMethod: 'wallet',
    };

    // Update user wallet
    const updatedUser = {
      ...currentUser,
      wallet: currentUser.wallet - total,
    };

    dispatch({ type: 'ADD_ORDER', payload: newOrder });
    dispatch({ type: 'UPDATE_USER', payload: updatedUser });
    
    // Add wallet transaction
    dispatch({
      type: 'ADD_WALLET_TRANSACTION',
      payload: {
        id: `txn_${Date.now()}`,
        userId: currentUser.id,
        amount: -total,
        type: 'debit',
        description: `Order #${newOrder.id.slice(-6)}`,
        date: new Date(),
        orderId: newOrder.id,
      },
    });

    setCart({});
    alert('Order placed successfully!');
  };

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item: MenuItem) => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                {item.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {item.description}
              </p>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-blue-600">
                  ₹{item.price.toFixed(2)}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Clock className="h-4 w-4 mr-1" />
                  {item.preparationTime}m
                </div>
              </div>

              <div className="flex items-center justify-between">
                {cart[item.id] ? (
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-semibold text-lg min-w-[2rem] text-center">
                      {cart[item.id]}
                    </span>
                    <button
                      onClick={() => addToCart(item.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(item.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      {getCartItemCount() > 0 && (
        <div className="fixed bottom-6 right-6 bg-white rounded-xl shadow-lg border border-gray-200 p-6 max-w-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Cart Summary</h3>
            <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
              {getCartItemCount()}
            </div>
          </div>
          
          <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
            {Object.entries(cart)
              .filter(([_, quantity]) => quantity > 0)
              .map(([itemId, quantity]) => {
                const item = menuItems.find(i => i.id === itemId)!;
                return (
                  <div key={itemId} className="flex justify-between text-sm">
                    <span>{item.name} x{quantity}</span>
                    <span>₹{(item.price * quantity).toFixed(2)}</span>
                  </div>
                );
              })}
          </div>
          
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-bold text-lg text-blue-600">
                ₹{getCartTotal().toFixed(2)}
              </span>
            </div>
            
            <button
              onClick={handleCheckout}
              disabled={!currentUser || getCartTotal() > (currentUser?.wallet || 0)}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>
                {getCartTotal() > (currentUser?.wallet || 0) 
                  ? 'Insufficient Balance' 
                  : 'Place Order'
                }
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuView;