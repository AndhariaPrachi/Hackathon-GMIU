import React, { useState } from 'react';
import { Star, MessageSquare, Filter, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FeedbackManagement: React.FC = () => {
  const { state } = useApp();
  const { feedback, menuItems } = state;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');

  const categories = ['all', 'general', 'food', 'service', 'cleanliness'];
  const ratings = ['all', '5', '4', '3', '2', '1'];

  const filteredFeedback = feedback.filter(fb => {
    const categoryMatch = selectedCategory === 'all' || fb.category === selectedCategory;
    const ratingMatch = selectedRating === 'all' || fb.rating === parseInt(selectedRating);
    return categoryMatch && ratingMatch;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const averageRating = feedback.length > 0 
    ? feedback.reduce((sum, fb) => sum + fb.rating, 0) / feedback.length 
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: feedback.filter(fb => fb.rating === rating).length,
    percentage: feedback.length > 0 
      ? (feedback.filter(fb => fb.rating === rating).length / feedback.length) * 100 
      : 0
  }));

  const renderStars = (rating: number) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating 
                ? 'text-yellow-400 fill-current' 
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Feedback Management</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <TrendingUp className="h-4 w-4" />
          <span>Average Rating: {averageRating.toFixed(1)}/5.0</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Feedback</p>
              <p className="text-3xl font-bold text-gray-900">{feedback.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Rating</p>
              <div className="flex items-center space-x-2">
                <p className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</p>
                <div className="flex space-x-1">
                  {renderStars(Math.round(averageRating))}
                </div>
              </div>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">5-Star Reviews</p>
              <p className="text-3xl font-bold text-gray-900">
                {feedback.filter(fb => fb.rating === 5).length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Star className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Low Ratings (≤2)</p>
              <p className="text-3xl font-bold text-gray-900 text-red-600">
                {feedback.filter(fb => fb.rating <= 2).length}
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <Star className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
        <div className="space-y-3">
          {ratingDistribution.map(({ rating, count, percentage }) => (
            <div key={rating} className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 w-16">
                <span className="text-sm font-medium">{rating}</span>
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-12">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <span className="font-medium text-gray-700">Filters:</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Rating:</label>
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {ratings.map(rating => (
                <option key={rating} value={rating}>
                  {rating === 'all' ? 'All Ratings' : `${rating} Stars`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Feedback List */}
      <div className="space-y-4">
        {filteredFeedback.map((fb) => (
          <div key={fb.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{fb.userName}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    {renderStars(fb.rating)}
                    <span>•</span>
                    <span className="capitalize">{fb.category}</span>
                    {fb.menuItemName && (
                      <>
                        <span>•</span>
                        <span>{fb.menuItemName}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <span className="text-sm text-gray-500">
                {new Date(fb.date).toLocaleDateString()}
              </span>
            </div>
            
            {fb.comment && (
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">{fb.comment}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredFeedback.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Feedback Found</h3>
          <p className="text-gray-600">
            {feedback.length === 0 
              ? 'No feedback has been submitted yet.' 
              : 'No feedback matches the current filters.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default FeedbackManagement;