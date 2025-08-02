import React, { useState } from 'react';
import { Star, MessageSquare, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FeedbackForm: React.FC = () => {
  const { state, dispatch } = useApp();
  const { menuItems, currentUser, feedback } = state;
  
  const [formData, setFormData] = useState({
    menuItemId: '',
    rating: 0,
    comment: '',
    category: 'general' as 'food' | 'service' | 'cleanliness' | 'general',
  });

  const userFeedback = feedback
    .filter(fb => fb.userId === currentUser?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser || formData.rating === 0) return;

    const menuItem = formData.menuItemId 
      ? menuItems.find(item => item.id === formData.menuItemId)
      : null;

    const newFeedback = {
      id: `feedback_${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      menuItemId: formData.menuItemId || undefined,
      menuItemName: menuItem?.name,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date(),
      category: formData.category,
    };

    dispatch({ type: 'ADD_FEEDBACK', payload: newFeedback });
    
    setFormData({
      menuItemId: '',
      rating: 0,
      comment: '',
      category: 'general',
    });

    alert('Thank you for your feedback!');
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : undefined}
            onClick={interactive ? () => setFormData({ ...formData, rating: star }) : undefined}
            className={`${
              star <= rating 
                ? 'text-yellow-400 fill-current' 
                : 'text-gray-300'
            } ${interactive ? 'hover:text-yellow-400 cursor-pointer' : ''}`}
            disabled={!interactive}
          >
            <Star className="h-6 w-6" />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Feedback Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Share Your Feedback</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="general">General</option>
                <option value="food">Food Quality</option>
                <option value="service">Service</option>
                <option value="cleanliness">Cleanliness</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Menu Item (Optional)
              </label>
              <select
                value={formData.menuItemId}
                onChange={(e) => setFormData({ ...formData, menuItemId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a menu item</option>
                {menuItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating *
              </label>
              {renderStars(formData.rating, true)}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments
              </label>
              <textarea
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                placeholder="Share your thoughts..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={formData.rating === 0}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>Submit Feedback</span>
            </button>
          </form>
        </div>

        {/* Recent Feedback */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Recent Feedback</h3>
          
          {userFeedback.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No feedback submitted yet</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {userFeedback.map((fb) => (
                <div key={fb.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {renderStars(fb.rating)}
                      <span className="text-sm text-gray-600 capitalize">
                        {fb.category}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(fb.date).toLocaleDateString()}
                    </span>
                  </div>
                  
                  {fb.menuItemName && (
                    <p className="text-sm font-medium text-gray-900 mb-1">
                      {fb.menuItemName}
                    </p>
                  )}
                  
                  {fb.comment && (
                    <p className="text-sm text-gray-700">{fb.comment}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;