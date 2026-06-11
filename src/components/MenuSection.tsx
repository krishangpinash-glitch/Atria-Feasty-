import React, { useState } from 'react';
import { Search, Star, Clock, ShoppingCart, Edit3, Trash2, CheckCircle, XCircle, Leaf, Flame, Sparkles, X, Loader2, Wine, BookOpen } from 'lucide-react';
import { FoodItem, User } from '../types';

interface MenuSectionProps {
  foodItems: FoodItem[];
  currentUser: User | null;
  onAddToCart: (food: FoodItem) => void;
  onUpdateMenu: (updated: FoodItem[]) => void;
  onShowToast?: (msg: string, type: 'success' | 'error' | 'info') => void;
}

const CATEGORIES = [
  'All',
  'Indian Foods',
  'Tandoori Breads & Parathas',
  'South Indian Specialties',
  'Indian Street Foods',
  'Italian Foods',
  'Spanish Foods',
  'Arabian Foods',
  'Japanese Foods',
  'Chinese Foods',
  'Desserts',
  'Ice Creams',
  'Juices'
];

export default function MenuSection({
  foodItems,
  currentUser,
  onAddToCart,
  onUpdateMenu,
  onShowToast
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');
  
  // Admin Editing State
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Indian Foods',
    description: '',
    price: 0,
    image: '',
    availabilityStatus: 'Available' as 'Available' | 'Unavailable',
    preparationTime: '15 mins',
    vegNonVeg: 'Veg' as 'Veg' | 'Non-Veg'
  });

  // Gemini API Cognition States
  const [selectedGeminiFood, setSelectedGeminiFood] = useState<FoodItem | null>(null);
  const [geminiData, setGeminiData] = useState<{
    detailedDescription: string;
    flavorProfile: string;
    pairings: string[];
    culinaryTips: string;
  } | null>(null);
  const [loadingGemini, setLoadingGemini] = useState(false);

  const handleOpenGeminiDetails = async (food: FoodItem) => {
    setSelectedGeminiFood(food);
    setLoadingGemini(true);
    setGeminiData(null);
    try {
      const response = await fetch('/api/gemini/dish-info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: food.name,
          category: food.category,
          vegNonVeg: food.vegNonVeg || 'Veg',
          price: food.price
        })
      });

      if (!response.ok) {
        throw new Error('Server returned error');
      }

      const data = await response.json();
      setGeminiData(data);
    } catch (e) {
      console.error("Gemini proxy connection error:", e);
      // Beautiful local fallback
      setGeminiData({
        detailedDescription: `An exquisite preparation of original ${food.name} seasoned perfectly with fresh garden greens, signature culinary compounds, and cooked in-house.`,
        flavorProfile: food.vegNonVeg === 'Non-Veg' ? 'Robust, Rich & Savory' : 'Balanced, Healthy & Aromatic',
        pairings: [
          food.category === 'Indian Foods' ? 'Lachha Paratha & Sweet Mango Lassi' : 'Gourmet Cold-Pressed Citrics',
          "House Green salad with lemon vinaigrette"
        ],
        culinaryTips: 'Serve warm on preheated platter to capture original depth of ground spices.'
      });
    } finally {
      setLoadingGemini(false);
    }
  };

  const canManageMenu = currentUser && (currentUser.role === 'OWNER' || currentUser.role === 'ADMIN');

  const showNotification = (msg: string, type: 'success' | 'error' | 'info' = 'success') => {
    if (onShowToast) {
      onShowToast(msg, type);
    }
  };

  // Filter items based on Category, Search query and Veg/Non-Veg tag
  const filteredItems = foodItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Default to 'Veg' for items without explicit tag
    const itemDiet = item.vegNonVeg || 'Veg';
    const matchesDiet = dietaryFilter === 'All' || itemDiet === dietaryFilter;

    return matchesCategory && matchesSearch && matchesDiet;
  });

  const handleEditClick = (item: FoodItem) => {
    setEditingItem(item);
    setIsAddingNew(false);
    setFormData({
      name: item.name,
      category: item.category,
      description: item.description,
      price: item.price,
      image: item.image,
      availabilityStatus: item.availabilityStatus,
      preparationTime: item.preparationTime,
      vegNonVeg: item.vegNonVeg || 'Veg'
    });
  };

  const handleCreateNewClick = () => {
    setIsAddingNew(true);
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'Indian Foods',
      description: '',
      price: 150,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
      availabilityStatus: 'Available',
      preparationTime: '15 mins',
      vegNonVeg: 'Veg'
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.price <= 0) return;

    if (isAddingNew) {
      const newItem: FoodItem = {
        id: 'food-' + Math.random().toString(36).substring(2, 9),
        name: formData.name,
        category: formData.category,
        description: formData.description,
        price: Number(formData.price),
        image: formData.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
        rating: 4.8,
        availabilityStatus: formData.availabilityStatus,
        preparationTime: formData.preparationTime,
        vegNonVeg: formData.vegNonVeg
      };
      onUpdateMenu([newItem, ...foodItems]);
      setIsAddingNew(false);
      showNotification(`"${newItem.name}" added to culinary catalog!`, 'success');
    } else if (editingItem) {
      const updatedMenu = foodItems.map(f => {
        if (f.id === editingItem.id) {
          return {
            ...f,
            name: formData.name,
            category: formData.category,
            description: formData.description,
            price: Number(formData.price),
            image: formData.image,
            availabilityStatus: formData.availabilityStatus,
            preparationTime: formData.preparationTime,
            vegNonVeg: formData.vegNonVeg
          };
        }
        return f;
      });
      onUpdateMenu(updatedMenu);
      setEditingItem(null);
      showNotification(`"${formData.name}" edited successfully!`, 'success');
    }
  };

  const handleDeleteItem = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove "${name}" from the menu?`)) {
      const updatedMenu = foodItems.filter(f => f.id !== id);
      onUpdateMenu(updatedMenu);
      showNotification(`Removed "${name}" from menu.`, 'info');
    }
  };

  return (
    <div className="space-y-8" id="menu-section-container">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Atria Live Catalog</span>
          <h2 className="text-3xl font-sans font-bold text-gray-900 dark:text-white mt-1 tracking-tight">Culinary Menu</h2>
          <p className="text-xs text-gray-550 dark:text-neutral-400 mt-1">Savor delicious traditional spices, curated breads, South Indian dosas, and global chef specialties.</p>
        </div>

        {/* Add food action for Owners and Admins */}
        {canManageMenu && (
          <button
            id="create-food-item-btn"
            onClick={handleCreateNewClick}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition cursor-pointer shrink-0"
          >
            + Create Food Item
          </button>
        )}
      </div>

      {/* ADMIN EDIT / ADD DRAWER PRESETS */}
      {(editingItem || isAddingNew) && (
        <div id="admin-food-form" className="p-6 bg-gray-50 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-neutral-800 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-sans font-bold text-gray-900 dark:text-white">
              {isAddingNew ? 'Create New Culinary Item' : `Edit: ${editingItem?.name}`}
            </h3>
            <button
              onClick={() => {
                setEditingItem(null);
                setIsAddingNew(false);
              }}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xs font-mono cursor-pointer"
            >
              Cancel Edit
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Food Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Catalog Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              >
                {CATEGORIES.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Dietary Type</label>
              <select
                value={formData.vegNonVeg}
                onChange={(e) => setFormData({ ...formData, vegNonVeg: e.target.value as 'Veg' | 'Non-Veg' })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="Veg">🌱 Vegetarian (Veg)</option>
                <option value="Non-Veg">🥩 Non-Vegetarian (Non-Veg)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Price (₹ INR) *</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Preparation Speed</label>
              <input
                type="text"
                value={formData.preparationTime}
                onChange={(e) => setFormData({ ...formData, preparationTime: e.target.value })}
                placeholder="Ex Check: 15 mins"
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Availability Status</label>
              <select
                value={formData.availabilityStatus}
                onChange={(e) => setFormData({ ...formData, availabilityStatus: e.target.value as 'Available' | 'Unavailable' })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="Available">Available for Cooking</option>
                <option value="Unavailable">Mark Temporary Out-Of-Stock</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Description</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1">Image URL Path</label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full text-xs rounded-xl border border-gray-250 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-950 text-gray-700 dark:text-neutral-300 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-3 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setIsAddingNew(false);
                }}
                className="px-4 py-2 bg-gray-200 dark:bg-neutral-800 text-gray-600 dark:text-neutral-350 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                {isAddingNew ? 'Create Item' : 'Save Modifications'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SEARCH, DIET BUTTONS, AND SCROLLING CATEGORIES */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 font-bold" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our delicious catalog for paneer, dosa, naan, paratha, ramen, tacos, sushi, mocktails..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm text-gray-800 dark:text-neutral-100 shadow-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
          />
        </div>

        {/* Veg/Non-Veg Filter Segment & Categories in a clean row/column */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          {/* Quick Dietary Filters */}
          <div className="flex items-center gap-1.5 bg-gray-105/90 dark:bg-neutral-900 p-1 rounded-xl self-start shrink-0 border border-gray-150 dark:border-neutral-805">
            <button
              onClick={() => setDietaryFilter('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                dietaryFilter === 'All'
                  ? 'bg-white dark:bg-neutral-800 text-gray-900 dark:text-white shadow-xs'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              🍽️ All
            </button>
            <button
              onClick={() => setDietaryFilter('Veg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                dietaryFilter === 'Veg'
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20 shadow-xs'
                  : 'text-gray-500 dark:text-gray-400 hover:text-emerald-500'
              }`}
            >
              <Leaf className="w-3.5 h-3.5 text-emerald-500 fill-current" /> Veg Only
            </button>
            <button
              onClick={() => setDietaryFilter('Non-Veg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                dietaryFilter === 'Non-Veg'
                  ? 'bg-red-500/10 text-red-650 dark:text-red-400 font-bold border border-red-500/20 shadow-xs'
                  : 'text-gray-500 dark:text-gray-400 hover:text-red-500'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-red-500" /> Non-Veg Only
            </button>
          </div>

          <div className="text-xs text-gray-500 dark:text-neutral-450 font-mono font-medium">
            Displaying <span className="text-emerald-600 dark:text-emerald-400 font-bold">{filteredItems.length}</span> delicacies
          </div>
        </div>

        {/* Category sliding badges */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-gray-100 dark:border-neutral-900/60">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-medium cursor-pointer shrink-0 transition ${
                selectedCategory === category
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10'
                  : 'bg-white dark:bg-neutral-950 border border-gray-200/50 dark:border-neutral-900 text-gray-650 dark:text-neutral-350 hover:bg-gray-50 dark:hover:bg-neutral-850'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* FOOD CARDS VIEW */}
      {filteredItems.length === 0 ? (
        <div className="py-20 text-center text-gray-450 border border-dashed border-gray-200 dark:border-neutral-805 rounded-3xl bg-gray-50/50 dark:bg-neutral-900/10">
          <p className="text-sm font-semibold">No food options match your current filter parameters.</p>
          <p className="text-xs text-gray-400 mt-1">Try resetting the dietary tag or selecting alternate categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="menu-items-grid">
          {filteredItems.map(food => {
            const isAvail = food.availabilityStatus === 'Available';
            const isVeg = food.vegNonVeg !== 'Non-Veg'; // default Veg

            return (
              <div 
                key={food.id} 
                className={`group bg-white dark:bg-neutral-900 rounded-2xl shadow-xs border border-gray-100 dark:border-neutral-850 overflow-hidden hover:shadow-md transition relative flex flex-col justify-between ${
                  !isAvail ? 'opacity-70' : ''
                }`}
              >
                {/* Product Image */}
                <div className="relative h-44 overflow-hidden bg-gray-50 dark:bg-neutral-800 shrink-0">
                  <img
                    referrerPolicy="no-referrer"
                    src={food.image} 
                    alt={food.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                  />
                  
                  {/* Veg/Non-Veg Traditional Dots Overlay */}
                  <span className="absolute top-3 left-3 bg-white/95 dark:bg-neutral-900/90 p-1.5 rounded-lg flex items-center justify-center shadow-md">
                    <span className={`w-3.5 h-3.5 border-2 flex items-center justify-center p-[1px] ${
                      isVeg ? 'border-emerald-600' : 'border-red-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        isVeg ? 'bg-emerald-600' : 'bg-red-600'
                      }`} />
                    </span>
                  </span>

                  <span className="absolute top-3 right-3 bg-white/90 dark:bg-neutral-950/90 text-gray-950 dark:text-amber-400 text-xs font-semibold px-2 py-0.5 rounded-lg flex items-center gap-0.5 shadow-xs">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-current animate-pulse" /> {food.rating}
                  </span>
                  
                  {/* Availability badge */}
                  <span className={`absolute bottom-3 left-3 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-md flex items-center gap-1 text-white ${
                    isAvail ? 'bg-emerald-650/85' : 'bg-red-650/85'
                  }`}>
                    {isAvail ? <CheckCircle className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-red-400" />}
                    {food.availabilityStatus}
                  </span>
                </div>

                {/* Content Container */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">{food.category}</span>
                      <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                        isVeg ? 'bg-emerald-50 text-emerald-655 dark:bg-emerald-950/20 dark:text-emerald-450' : 'bg-red-50 text-red-655 dark:bg-red-950/20 dark:text-red-450'
                      }`}>
                        {isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>
                    <h3 className="font-sans font-bold text-gray-950 dark:text-white text-sm line-clamp-1 mt-1">{food.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1 line-clamp-2 h-8 leading-relaxed">
                      {food.description}
                    </p>

                    {/* Gemini AI Gourmet Recommendation trigger */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenGeminiDetails(food);
                      }}
                      className="mt-2.5 w-full py-1.5 px-3 border border-emerald-500/25 dark:border-emerald-500/15 hover:border-emerald-555 bg-emerald-50/10 hover:bg-emerald-50/30 dark:bg-emerald-950/5 dark:hover:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-xl text-[10px] font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer selection:bg-transparent"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/20 animate-pulse" /> AI Gourmet pairing & Details
                    </button>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {/* Price and timing details */}
                    <div className="flex justify-between items-center text-[10px] text-gray-450 font-semibold font-mono">
                      <span className="flex items-center gap-0.5"><Clock className="w-3" /> {food.preparationTime}</span>
                      <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">₹{food.price}</span>
                    </div>

                    {/* Manage capabilities vs Add to Cart capability */}
                    <div className="flex gap-2">
                      {canManageMenu ? (
                        <>
                          <button
                            onClick={() => handleEditClick(food)}
                            className="flex-1 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400 rounded-xl text-xs font-bold leading-none flex items-center justify-center gap-1 transition cursor-pointer"
                            title="Edit Item details"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Modify
                          </button>
                          <button
                            onClick={() => handleDeleteItem(food.id, food.name)}
                            className="p-1.5 border border-red-100 hover:border-red-200 text-red-500 dark:border-red-950 dark:text-red-400 rounded-xl transition cursor-pointer"
                            title="Delete Item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          disabled={!isAvail}
                          onClick={() => onAddToCart(food)}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                            isAvail 
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs hover:shadow-md' 
                              : 'bg-gray-100 dark:bg-neutral-800 text-gray-400 cursor-not-allowed border-none'
                          }`}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" /> Add To Feast
                        </button>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* GEMINI AI DETAILED MODAL OVERLAY */}
      {selectedGeminiFood && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
          onClick={() => setSelectedGeminiFood(null)}
          id="gemini-ai-modal"
        >
          <div 
            className="relative bg-white dark:bg-neutral-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 dark:border-neutral-800 transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header banner */}
            <div className="h-32 bg-linear-to-br from-emerald-600 via-teal-700 to-cyan-800 p-6 relative flex flex-col justify-end text-white">
              <button 
                type="button"
                onClick={() => setSelectedGeminiFood(null)}
                className="absolute top-4 right-4 p-1.5 bg-black/30 hover:bg-black/50 text-white rounded-full transition cursor-pointer"
                title="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-350 fill-emerald-300/35 animate-spin-slow" />
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-emerald-500/40 px-2 py-0.5 rounded-full">
                  Gemini Gastronomy Suite
                </span>
              </div>
              <h4 className="text-lg font-sans font-extrabold mt-1 truncate">{selectedGeminiFood.name}</h4>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {loadingGemini ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
                  <p className="text-xs font-mono text-gray-500 dark:text-neutral-400">Querying Gemini Server...</p>
                </div>
              ) : geminiData ? (
                <>
                  {/* Detailed Description */}
                  <div>
                    <h5 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider font-mono flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-teal-650" /> Chef Description
                    </h5>
                    <p className="text-sm text-gray-700 dark:text-neutral-300 mt-1.5 leading-relaxed font-sans">
                      {geminiData.detailedDescription}
                    </p>
                  </div>

                  {/* Flavor Profile Indicator */}
                  <div className="bg-emerald-50/50 dark:bg-neutral-950/20 p-3.5 rounded-2xl border border-emerald-500/10 flex justify-between items-center">
                    <div>
                      <h5 className="text-[9px] uppercase font-bold text-emerald-700 dark:text-emerald-400 tracking-widest font-mono">
                        Flavor Profile
                      </h5>
                      <p className="text-sm font-sans font-extrabold text-teal-900 dark:text-teal-400 mt-0.5">
                        {geminiData.flavorProfile}
                      </p>
                    </div>
                    
                    <span className="w-10 h-10 bg-emerald-600/10 text-emerald-600 rounded-full flex items-center justify-center">
                      <Flame className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Curated Pairings */}
                  <div>
                    <h5 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider font-mono flex items-center gap-1.5">
                      <Wine className="w-3.5 h-3.5 text-cyan-650" /> Curated Beverage & Side Pairings
                    </h5>
                    <ul className="mt-2 space-y-2">
                       {geminiData.pairings.map((pairing, i) => (
                        <li 
                          key={i} 
                          className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-neutral-400"
                        >
                          <span className="w-4 h-4 rounded-full bg-cyan-100 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="font-sans leading-tight">{pairing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Secret Chef Tip */}
                  <div className="border-t border-gray-100 dark:border-neutral-805 pt-4">
                    <p className="text-[10px] font-mono text-gray-400 italic">
                      <strong className="text-emerald-600 dark:text-emerald-500 not-italic">Chef secret tip: </strong> 
                      {geminiData.culinaryTips}
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-center text-xs text-red-500">Could not retrieve AI culinary models.</p>
              )}
            </div>

            {/* Modal Footer block */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-900/60 border-t border-gray-100 dark:border-neutral-805 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedGeminiFood(null)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
