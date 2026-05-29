import { create } from 'zustand';
import { MOCK_PRODUCTS, MOCK_ORDERS, MOCK_VENDORS, Product, Vendor, Order } from '../data/mockData';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  selectedSpec?: string;
}

export interface SystemNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: string;
}

interface MercatoStore {
  // Products & Vendors
  products: Product[];
  vendors: Vendor[];
  
  // App Theme & Role
  theme: 'light' | 'dark';
  userRole: 'customer' | 'vendor' | 'admin';
  selectedVendorId: string; // Vendor active in vendor panel
  
  // Customer Storefront
  cart: CartItem[];
  wishlist: string[];
  orders: Order[]; // Typed properly to replace any[]
  activeCoupon: { code: string; discountPercent: number } | null;
  searchQuery: string;
  
  // Notifications
  notifications: SystemNotification[];
  
  // Actions
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setUserRole: (role: 'customer' | 'vendor' | 'admin') => void;
  setSelectedVendorId: (vendorId: string) => void;
  
  // Cart Actions
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, color?: string, size?: string, spec?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, color?: string, size?: string, spec?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Checkout & Ordering
  placeOrder: (shippingDetails: {
    name: string;
    email: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  }, paymentMethod: string) => Order | null;
  
  // Vendor Admin Actions
  addMockProduct: (product: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount' | 'aiSummary' | 'faqs'>) => void;
  updateMockProduct: (productId: string, updatedFields: Partial<Product>) => void;
  deleteMockProduct: (productId: string) => void;
  toggleVendorStatus: (vendorId: string) => void;
  
  // Notifications Actions
  addNotification: (message: string, type?: SystemNotification['type']) => void;
  dismissNotification: (id: string) => void;
}

export const useStore = create<MercatoStore>((set, get) => ({
  products: MOCK_PRODUCTS,
  vendors: MOCK_VENDORS,
  theme: 'light',
  userRole: 'customer',
  selectedVendorId: 'apex',
  cart: [],
  wishlist: [],
  orders: MOCK_ORDERS,
  activeCoupon: null,
  searchQuery: '',
  notifications: [
    { id: '1', type: 'info', message: 'Welcome to Mercato! Toggle roles in the header to preview the Customer, Vendor, or Admin experience.', timestamp: 'Just now' }
  ],

  toggleTheme: () => {
    const nextTheme = get().theme === 'light' ? 'dark' : 'light';
    get().setTheme(nextTheme);
  },
  
  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== 'undefined') {
      localStorage.setItem('mercato-theme', theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  },

  setUserRole: (userRole) => {
    set({ userRole });
    get().addNotification(`Switched role to ${userRole.toUpperCase()}`, 'success');
  },

  setSelectedVendorId: (selectedVendorId) => set({ selectedVendorId }),

  addToCart: (newItem) => {
    set((state) => {
      const existingItemIndex = state.cart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedColor === newItem.selectedColor &&
          item.selectedSize === newItem.selectedSize &&
          item.selectedSpec === newItem.selectedSpec
      );

      let newCart;
      if (existingItemIndex > -1) {
        newCart = [...state.cart];
        newCart[existingItemIndex].quantity += newItem.quantity;
      } else {
        newCart = [...state.cart, newItem];
      }

      // Add a nice toast
      setTimeout(() => {
        get().addNotification(`Added ${newItem.product.title} to cart.`, 'success');
      }, 50);

      return { cart: newCart };
    });
  },

  removeFromCart: (productId, color, size, spec) => {
    set((state) => {
      const newCart = state.cart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size &&
            item.selectedSpec === spec
          )
      );
      return { cart: newCart };
    });
  },

  updateCartQuantity: (productId, quantity, color, size, spec) => {
    set((state) => {
      const newCart = state.cart.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size &&
          item.selectedSpec === spec
        ) {
          return { ...item, quantity: Math.max(1, quantity) };
        }
        return item;
      });
      return { cart: newCart };
    });
  },

  clearCart: () => set({ cart: [], activeCoupon: null }),

  applyCoupon: (code) => {
    const cleanCode = code.trim().toUpperCase();
    let discountPercent = 0;
    if (cleanCode === 'MERCATO10') {
      discountPercent = 10;
    } else if (cleanCode === 'SUPERVENDOR') {
      discountPercent = 15;
    } else {
      get().addNotification('Invalid coupon code.', 'error');
      return false;
    }

    set({ activeCoupon: { code: cleanCode, discountPercent } });
    get().addNotification(`Applied coupon ${cleanCode}: ${discountPercent}% off!`, 'success');
    return true;
  },

  removeCoupon: () => {
    set({ activeCoupon: null });
    get().addNotification('Coupon removed.', 'info');
  },

  toggleWishlist: (productId) => {
    set((state) => {
      const isWishlisted = state.wishlist.includes(productId);
      const newWishlist = isWishlisted
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId];
      
      const product = state.products.find((p) => p.id === productId);
      const msg = isWishlisted 
        ? `Removed ${product?.title || 'item'} from wishlist.` 
        : `Added ${product?.title || 'item'} to wishlist.`;
      
      setTimeout(() => {
        get().addNotification(msg, isWishlisted ? 'info' : 'success');
      }, 50);

      return { wishlist: newWishlist };
    });
  },

  isInWishlist: (productId) => {
    return get().wishlist.includes(productId);
  },

  placeOrder: (shippingDetails, paymentMethod) => {
    const state = get();
    if (state.cart.length === 0) return null;

    // Calculate subtotal, discount, total
    const subtotal = state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = state.activeCoupon ? (subtotal * state.activeCoupon.discountPercent) / 100 : 0;
    const finalTotal = Math.round(subtotal - discount + 150); // Add ₹150 flat shipping/handling

    // Group items into vendorIds
    const vendorIds = Array.from(new Set(state.cart.map((item) => item.product.vendorId)));

    // Create a new order object
    const newOrder: Order = {
      id: `ord_${Math.floor(100 + Math.random() * 900)}`,
      customerName: shippingDetails.name,
      customerEmail: shippingDetails.email,
      items: state.cart.map((item) => ({
        productId: item.product.id,
        title: item.product.title,
        price: item.product.price,
        quantity: item.quantity,
        color: item.selectedColor,
        size: item.selectedSize,
        spec: item.selectedSpec
      })),
      total: finalTotal,
      status: 'Pending Approval',
      date: new Date().toISOString(),
      vendorIds,
      shippingAddress: {
        street: shippingDetails.street,
        city: shippingDetails.city,
        state: shippingDetails.state,
        zip: shippingDetails.zip,
        country: shippingDetails.country
      },
      riskScore: paymentMethod === 'Crypto' ? 45 : 15,
      riskFactors: paymentMethod === 'Crypto' ? ['Simulated crypto transaction flagged for secondary signature checking'] : []
    };

    // Update state
    set((s) => {
      // Add order
      const updatedOrders = [newOrder, ...s.orders];
      
      // Update vendor stats (simulated real-time sync!)
      const updatedVendors = s.vendors.map((vendor) => {
        if (vendorIds.includes(vendor.id)) {
          const vendorItems = s.cart.filter((c) => c.product.vendorId === vendor.id);
          const vendorSales = vendorItems.reduce((acc, c) => acc + c.quantity, 0);
          const vendorRevenue = vendorItems.reduce((acc, c) => acc + c.product.price * c.quantity, 0);

          return {
            ...vendor,
            sales: vendor.sales + vendorSales,
            revenue: vendor.revenue + vendorRevenue
          };
        }
        return vendor;
      });

      // Update product inventory levels (subtract stock)
      const updatedProducts = s.products.map((p) => {
        const cartItem = s.cart.find((c) => c.product.id === p.id);
        if (cartItem) {
          return {
            ...p,
            stock: Math.max(0, p.stock - cartItem.quantity)
          };
        }
        return p;
      });

      return {
        orders: updatedOrders,
        vendors: updatedVendors,
        products: updatedProducts
      };
    });

    get().clearCart();
    get().addNotification(`Order ${newOrder.id} placed successfully! Check active dashboards.`, 'success');
    return newOrder;
  },

  addMockProduct: (newP) => {
    set((state) => {
      const generatedId = `p${state.products.length + 1}`;
      const fullProduct: Product = {
        ...newP,
        id: generatedId,
        rating: 5.0,
        reviewCount: 0,
        aiSummary: `AI generated overview: Premium ${newP.title} in category ${newP.category}. Sourced from ${newP.vendorName}. Perfect choice for high-quality requirements.`,
        faqs: [
          { q: 'Is there a warranty included?', a: 'Yes, this product comes with a vendor-backed 12-month manufacturer warranty.' }
        ],
        reviews: [],
        images: newP.images.length > 0 ? newP.images : ['https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80']
      };

      return {
        products: [fullProduct, ...state.products]
      };
    });

    get().addNotification(`Product "${newP.title}" has been listed on the marketplace!`, 'success');
  },

  updateMockProduct: (productId, updatedFields) => {
    set((state) => ({
      products: state.products.map((p) => (p.id === productId ? { ...p, ...updatedFields } : p))
    }));
    get().addNotification(`Product updated successfully.`, 'success');
  },

  deleteMockProduct: (productId) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== productId)
    }));
    get().addNotification(`Product removed from database.`, 'info');
  },

  toggleVendorStatus: (vendorId) => {
    get().addNotification(`Vendor status toggled for ${vendorId}.`, 'info');
  },

  addNotification: (message, type = 'info') => {
    const id = Math.random().toString(36).substring(7);
    const newNotif: SystemNotification = {
      id,
      type,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications.slice(0, 19)]
    }));
  },

  dismissNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id)
    }));
  }
}));
