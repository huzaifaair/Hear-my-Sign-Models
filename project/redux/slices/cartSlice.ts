import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  selectedSize?: string | null;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const { id, selectedSize } = action.payload;
      
      // Check if item with same ID and size already exists
      const existingItemIndex = state.items.findIndex(
        item => item.id === id && item.selectedSize === selectedSize
      );
      
      if (existingItemIndex >= 0) {
        // Increase quantity if item already exists
        state.items[existingItemIndex].quantity += action.payload.quantity;
      } else {
        // Add new item
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<{ id: string; selectedSize?: string | null }>) => {
      const { id, selectedSize } = action.payload;
      
      state.items = state.items.filter(
        item => !(item.id === id && item.selectedSize === selectedSize)
      );
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number; selectedSize?: string | null }>) => {
      const { id, quantity, selectedSize } = action.payload;
      
      const itemIndex = state.items.findIndex(
        item => item.id === id && item.selectedSize === selectedSize
      );
      
      if (itemIndex >= 0) {
        state.items[itemIndex].quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;