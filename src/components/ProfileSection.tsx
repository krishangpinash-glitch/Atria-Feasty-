import React from 'react';
import { 
  User as UserIcon, Heart, Award, ShieldAlert, CheckCircle2, Clock, 
  MapPin, Sparkles, Trash2, ArrowUpRight, BarChart3, Utensils, Coffee 
} from 'lucide-react';
import { User, Order, FoodItem } from '../types';

interface ProfileSectionProps {
  currentUser: User;
  ordersList: Order[];
  foodItems: FoodItem[];
  onCancelOrder: (orderId: string) => void;
  onLogout: () => void;
  setActiveTab: (tab: string) => void;
}

export default function ProfileSection({
  currentUser,
  ordersList,
  foodItems,
  onCancelOrder,
  onLogout,
  setActiveTab
}: ProfileSectionProps) {
  // 1. Get user Specific Orders
  const myOrders = ordersList.filter(
    ord => ord.username.toLowerCase() === currentUser.username.toLowerCase()
  );

  // 1.1 Active and Historic Orders
  const activeOrders = myOrders.filter(
    ord => ord.status !== 'Delivered' && ord.status !== 'Served' && ord.status !== 'Cancelled'
  );
  
  const completedOrders = myOrders.filter(
    ord => ord.status === 'Delivered' || ord.status === 'Served'
  );

  // 2. Taste Analytics Engine
  let totalItemsOrdered = 0;
  let vegCount = 0;
  let nonVegCount = 0;
  const cuisineCategoryWeights: Record<string, number> = {};
  const dishItemWeights: Record<string, { count: number, name: string }> = {};

  myOrders.forEach(ord => {
    // Skip cancelled orders for analytics
    if (ord.status === 'Cancelled') return;

    ord.items.forEach(item => {
      totalItemsOrdered += item.quantity;
      
      // Attempt to look up the item to discover vegNonVeg and authentic category
      const cachedItem = foodItems.find(f => f.id === item.foodId || f.name.toLowerCase() === item.foodName.toLowerCase());
      
      if (cachedItem) {
        // Cuisine Category
        const ctg = cachedItem.category;
        cuisineCategoryWeights[ctg] = (cuisineCategoryWeights[ctg] || 0) + item.quantity;

        // Veg / Non-Veg
        if (cachedItem.vegNonVeg === 'Non-Veg') {
          nonVegCount += item.quantity;
        } else {
          vegCount += item.quantity;
        }
      } else {
        // Fallback checks
        const lowerName = item.foodName.toLowerCase();
        if (lowerName.includes('chicken') || lowerName.includes('lamb') || lowerName.includes('fish') || lowerName.includes('prawn') || lowerName.includes('beef') || lowerName.includes('egg')) {
          nonVegCount += item.quantity;
        } else {
          vegCount += item.quantity;
        }
      }

      // Track individual dish frequency
      if (!dishItemWeights[item.foodName]) {
        dishItemWeights[item.foodName] = { count: 0, name: item.foodName };
      }
      dishItemWeights[item.foodName].count += item.quantity;
    });
  });

  // Calculate highest preferred cuisine
  let topCuisine = 'None FoundYet';
  let maxCuisineQty = 0;
  Object.entries(cuisineCategoryWeights).forEach(([cuisine, qty]) => {
    if (qty > maxCuisineQty) {
      maxCuisineQty = qty;
      topCuisine = cuisine;
    }
  });

  // Calculate most ordered dish
  let topDish = 'First Bite Pending';
  let maxDishQty = 0;
  Object.values(dishItemWeights).forEach(dishObj => {
    if (dishObj.count > maxDishQty) {
      maxDishQty = dishObj.count;
      topDish = dishObj.name;
    }
  });

  // Decide Diner Personae
  let dinerBadge = 'Amateur Food Enthusiast';
  let badgeColor = 'from-emerald-500 to-teal-600';
  let badgeDescription = 'Beginning a royal food exploration journey at Atria Feasty!';

  if (totalItemsOrdered >= 12) {
    dinerBadge = 'Atria Gastronomic Legend';
    badgeColor = 'from-violet-600 to-indigo-700 text-white';
    badgeDescription = 'Utterly peerless. An ultimate authority on luxury cuisines & royal mocktails!';
  } else if (totalItemsOrdered >= 6) {
    dinerBadge = 'Culinary Royal Elite';
    badgeColor = 'from-amber-500 to-orange-600 text-white';
    badgeDescription = 'Acclaimed connoisseur of rich spices and authentic gourmet flavors!';
  } else if (totalItemsOrdered > 0) {
    if (nonVegCount > vegCount) {
      dinerBadge = 'Spicy Feast Master (Non-Veg)';
      badgeColor = 'from-red-500 to-rose-600 text-white';
      badgeDescription = 'Savoring roasted tandoori meats, heavy arabian mandis & curries!';
    } else {
      dinerBadge = 'Serene Herbaceous Artisan (Veg)';
      badgeColor = 'from-green-500 to-emerald-600 text-white';
      badgeDescription = 'Gourmet vegetarian explorer loving premium paneers and fresh juice mixes!';
    }
  }

  // Define steps for visual tracking
  const getStatusStepIndex = (status: string): number => {
    switch (status) {
      case 'Pending': return 0;
      case 'Accepted': return 1;
      case 'Preparing': return 2;
      case 'Ready': return 3;
      case 'Served':
      case 'Delivered': return 4;
      default: return 0;
    }
  };

  const STEPS = [
    { title: 'Ordered', desc: 'Sunk into kitchen log' },
    { title: 'Accepted', desc: 'Approved by Chef' },
    { title: 'Preparing', desc: 'Simmering & Spicing' },
    { title: 'Ready', desc: 'Hot & Packed' },
    { title: 'Feast On', desc: 'Served / Delivered' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-3 space-y-8 animate-fade-in" id="profile-container">
      
      {/* 1. Header Hero Card */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-950 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-emerald-500 to-teal-400 text-neutral-950 font-black text-2xl sm:text-3xl rounded-2xl flex items-center justify-center shadow-lg">
            {currentUser.fullName.charAt(0)}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{currentUser.fullName}</h2>
              <span className={`text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-mono uppercase font-bold bg-gradient-to-r ${badgeColor} shadow-md`}>
                {currentUser.membershipLevel} Club
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1 flex items-center gap-1.5 font-mono">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {currentUser.email} • Username: @{currentUser.username}
            </p>
            <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              {currentUser.address || 'Address coordinates not set.'}
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-gray-200 border border-neutral-750 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition"
        >
          End Session safely
        </button>
      </div>

      {/* 2. Primary Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: DINER ANALYTICS PROFILE (Span 4) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-850 rounded-3xl p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-50 dark:border-neutral-800">
              <div className="p-2 bg-emerald-55 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-lg">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-950 dark:text-white">Taste Preferences & Analytics</h3>
                <p className="text-[10px] text-gray-400">Order-history backed culinary habits</p>
              </div>
            </div>

            {/* Custom Taste Badge */}
            <div className={`p-4 rounded-2xl bg-gradient-to-br ${badgeColor} text-white space-y-1 relative overflow-hidden shadow-md`}>
              <div className="absolute right-2 top-2 opacity-10">
                <Sparkles className="w-20 h-20" />
              </div>
              <span className="text-[8px] tracking-wider uppercase font-mono font-black opacity-80">CULINARY PERSONALITY badge</span>
              <h4 className="text-sm font-black tracking-wide">{dinerBadge}</h4>
              <p className="text-[10px] leading-relaxed opacity-90">{badgeDescription}</p>
            </div>

            {/* General Stats Details */}
            <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
              <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-xl border border-gray-100 dark:border-neutral-810">
                <span className="text-gray-400 block text-[9px] uppercase font-semibold">Ordered Units</span>
                <span className="text-sm font-extrabold text-gray-950 dark:text-white block mt-0.5">{totalItemsOrdered} dishes</span>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-xl border border-gray-100 dark:border-neutral-810">
                <span className="text-gray-400 block text-[9px] uppercase font-semibold">completed tabs</span>
                <span className="text-sm font-extrabold text-gray-950 dark:text-white block mt-0.5">{completedOrders.length} checks</span>
              </div>
            </div>

            {/* Cuisine Preferences (Vertical Visualizer) */}
            <div className="space-y-3.5 pt-2">
              <h4 className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5 justify-between">
                <span>Cuisine Affinities Matrix</span>
                <span className="text-[10px] font-mono font-normal text-gray-400">Total Items: {totalItemsOrdered}</span>
              </h4>

              {totalItemsOrdered === 0 ? (
                <div className="text-center py-6 text-xs text-gray-400 border border-dashed border-gray-150 dark:border-neutral-800 rounded-2xl bg-gray-50/20 dark:bg-neutral-900/10">
                  <Utensils className="w-8 h-8 text-gray-350 mx-auto mb-2 opacity-50" />
                  Order food to seed taste visual matrix!
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Veg vs Non-Veg Pie Representation */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-500">
                      <span>Vegetarian dishes ({vegCount})</span>
                      <span>Non-Vegetarian ({nonVegCount})</span>
                    </div>
                    <div className="h-2 rounded-full bg-red-100 dark:bg-red-950/30 overflow-hidden flex">
                      <div 
                        className="bg-emerald-500 h-full transition-all duration-500" 
                        style={{ width: `${(vegCount / (vegCount + nonVegCount || 1)) * 100}%` }}
                      />
                      <div 
                        className="bg-red-500 h-full transition-all duration-500" 
                        style={{ width: `${(nonVegCount / (vegCount + nonVegCount || 1)) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Top cuisine Categories Bar chart */}
                  <div className="space-y-2 pt-2 border-t border-gray-50 dark:border-neutral-800">
                    <span className="text-[10px] text-gray-400 block uppercase font-mono font-semibold">Cuisine Distribution</span>
                    {Object.entries(cuisineCategoryWeights).map(([cuisine, score]) => {
                      const perc = Math.round((score / totalItemsOrdered) * 100);
                      return (
                        <div key={cuisine} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono text-gray-700 dark:text-neutral-300">
                            <span className="font-semibold">{cuisine}</span>
                            <span>{perc}% ({score} Qty)</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                              style={{ width: `${perc}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Highlights statistics */}
                  <div className="p-3 bg-emerald-50/30 dark:bg-emerald-950/10 border border-emerald-100/40 dark:border-emerald-950/30 rounded-2xl space-y-1.5 mt-2">
                    <div className="text-[10px] font-mono font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
                      PREMIUM TASTE INSIGHTS
                    </div>
                    <ul className="text-[10px] space-y-1 text-gray-600 dark:text-neutral-300 leading-normal pl-1 list-disc list-inside">
                      <li>Your favorite culinary domain is <strong className="text-gray-900 dark:text-white">{topCuisine}</strong>.</li>
                      <li>Most repeatedly checked dish choice is <strong className="text-gray-900 dark:text-white">"{topDish}"</strong>!</li>
                      <li>You favor <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">{vegCount >= nonVegCount ? 'Vegetarian delicacies' : 'Rich Non-veg platters'}</strong> primarily.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE ORDER TIMELINE TRACKER (Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Orders Tracker */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-850 rounded-3xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-gray-55 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-50 text-amber-500 dark:bg-amber-950/20 rounded-lg">
                  <Clock className="w-5 h-5 animate-spin" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-950 dark:text-white">Active Feast Order Tracker</h3>
                  <p className="text-[10px] text-gray-400">Live progress coordinates of your kitchen orders</p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full font-bold uppercase animate-pulse">
                {activeOrders.length} Active
              </span>
            </div>

            {activeOrders.length === 0 ? (
              <div className="text-center py-10 space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-gray-50 dark:bg-neutral-805 flex items-center justify-center mx-auto text-gray-350">
                  <Coffee className="w-6 h-6 text-gray-450" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-gray-800 dark:text-neutral-300">No active orders cooking right now.</p>
                  <p className="text-[10px] text-gray-400 max-w-sm mx-auto">All recent delicious checks are either served or none placed yet. Treat yourself to a meal now!</p>
                </div>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition cursor-pointer"
                >
                  Browse Menu Card
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {activeOrders.map(order => {
                  const currentIdx = getStatusStepIndex(order.status);
                  
                  return (
                    <div key={order.id} className="p-5 rounded-2xl border border-gray-150 dark:border-neutral-805 bg-gray-50/20 dark:bg-neutral-900/50 space-y-5">
                      
                      {/* Tracker Top Details */}
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <div className="text-[9px] bg-emerald-100 text-emerald-800 font-mono px-2 py-0.5 rounded-full uppercase inline-block font-semibold">
                            {order.fulfillmentType || 'Dine-In'} Tab
                          </div>
                          <h4 className="text-xs font-bold text-gray-950 dark:text-white mt-1">Invoice Reference: #{order.id}</h4>
                          <span className="text-[10px] text-gray-400 font-mono mt-0.5 block">{order.timestamp}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-extrabold text-emerald-650 block">₹{order.total} total</span>
                          <span className="text-[9px] font-mono text-gray-400 block mt-0.5">Payment: {order.paymentMethod}</span>
                          
                          {order.status === 'Pending' && (
                            <button
                              onClick={() => {
                                if (confirm("Clear this dining request? This is irreversible.")) {
                                  onCancelOrder(order.id);
                                }
                              }}
                              className="text-[10px] text-red-500 hover:text-red-650 hover:underline mt-1 font-mono uppercase block ml-auto cursor-pointer"
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Purchased Dishes Summary List */}
                      <div className="bg-white/50 dark:bg-neutral-900/60 p-3 rounded-xl border border-gray-100 dark:border-neutral-810">
                        <span className="text-[9px] text-gray-400 uppercase font-mono block mb-1">Dishes list</span>
                        <div className="text-[10px] space-y-1 text-gray-700 dark:text-neutral-300">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between font-mono">
                              <span>• {it.foodName} <strong className="text-gray-901 dark:text-white">x{it.quantity}</strong></span>
                              <span>₹{it.price * it.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Visual Line Progress Timeline */}
                      <div className="pt-2">
                        <div className="relative">
                          {/* Background Track Line */}
                          <div className="absolute top-4 left-0 right-0 h-1 bg-gray-100 dark:bg-neutral-800 -translate-y-1/2 z-0" />
                          {/* Active filled Track */}
                          <div 
                            className="absolute top-4 left-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 -translate-y-1/2 z-0 transition-all duration-700" 
                            style={{ width: `${(currentIdx / (STEPS.length - 1)) * 100}%` }}
                          />

                          {/* Steps circles */}
                          <div className="relative z-10 flex justify-between">
                            {STEPS.map((step, idx) => {
                              const isCompleted = idx <= currentIdx;
                              const isActive = idx === currentIdx;

                              return (
                                <div key={idx} className="flex flex-col items-center flex-1 text-center group">
                                  {/* Point */}
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 text-xs font-mono font-bold ${
                                    isActive
                                      ? 'bg-amber-500 text-neutral-950 scale-110 shadow-lg shadow-amber-500/20 ring-4 ring-amber-100 dark:ring-amber-950'
                                      : isCompleted 
                                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                        : 'bg-gray-105 dark:bg-neutral-805 text-gray-400 border border-gray-150 dark:border-neutral-750'
                                  }`}>
                                    {isCompleted && !isActive ? (
                                      <CheckCircle2 className="w-4 h-4 text-white" />
                                    ) : (
                                      idx + 1
                                    )}
                                  </div>
                                  {/* Titles */}
                                  <span className={`text-[9px] font-sans font-bold mt-1.5 transition ${
                                    isActive ? 'text-amber-500' : isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400'
                                  }`}>
                                    {step.title}
                                  </span>
                                  {/* Description */}
                                  <span className="text-[7.5px] text-gray-450 hidden sm:block max-w-[85px] leading-tight font-mono">
                                    {step.desc}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Historical tab log */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-850 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-extrabold text-gray-901 dark:text-white uppercase font-mono tracking-wider">Completed Dishes History Ledger</h3>
            
            {completedOrders.length === 0 ? (
              <p className="text-xs text-gray-400 py-6 text-center border border-dashed border-gray-100 dark:border-neutral-800 rounded-2xl bg-gray-50/10">No past dining checkouts saved yet.</p>
            ) : (
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {completedOrders.map(history => (
                  <div key={history.id} className="p-3.5 rounded-xl border border-gray-150 dark:border-neutral-810 bg-gray-50/10 text-[10px] font-mono text-gray-600 dark:text-neutral-300 flex justify-between items-center flex-wrap gap-2">
                    <div>
                      <span className="font-bold text-gray-900 dark:text-white text-xs block">Invoice: #{history.id}</span>
                      <span className="text-gray-400 block mt-0.5">{history.timestamp} • {history.items.length} dishes</span>
                    </div>
                    <div className="text-right">
                      <strong className="text-gray-900 dark:text-white block">₹{history.total}</strong>
                      <span className="text-emerald-600 font-bold uppercase text-[9px] bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.5 rounded">
                        Served & Paid
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
