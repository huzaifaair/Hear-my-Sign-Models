import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from './cartSlice';

interface Order {
  id: string;
  items: CartItem[];
  address: {
    fullName: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
}

interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
}

// Mock API function for placing an order
const placeOrderAPI = async (orderData: Omit<Order, 'id' | 'status'>): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Generate a random order ID
  const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
  
  return orderId;
};

// Async thunk for placing an order
export const placeOrder = createAsyncThunk(
  'orders/placeOrder',
  async (orderData: Omit<Order, 'id' | 'status'>) => {
    const orderId = await placeOrderAPI(orderData);
    
    return {
      ...orderData,
      id: orderId,
      status: 'pending' as const,
    };
  }
);

const initialState: OrdersState = {
  orders: [],
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(placeOrder.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(placeOrder.fulfilled, (state, action) => {
      state.loading = false;
      state.orders.push(action.payload);
    });
    builder.addCase(placeOrder.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to place order';
    });
  },
});

export default orderSlice.reducer;