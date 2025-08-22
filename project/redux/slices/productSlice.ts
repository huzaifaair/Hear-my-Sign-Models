import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { mockProducts, mockCategories } from '@/utils/mockData';

interface ProductsState {
  products: Product[];
  categories: string[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
  category: string;
  searchQuery: string;
}

// Mock API functions (in a real app, these would make actual API calls)
const fetchProductsFromAPI = async (category: string = ''): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (category) {
    return mockProducts.filter(product => product.category === category);
  }
  
  return mockProducts;
};

const fetchProductByIdFromAPI = async (id: string): Promise<Product> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const product = mockProducts.find(p => p.id === id);
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  return product;
};

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { getState }) => {
    const { products } = getState() as { products: ProductsState };
    const response = await fetchProductsFromAPI(products.category);
    
    return response;
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: string) => {
    const response = await fetchProductByIdFromAPI(id);
    
    return response;
  }
);

const initialState: ProductsState = {
  products: [],
  categories: mockCategories,
  currentProduct: null,
  loading: false,
  error: null,
  category: '',
  searchQuery: '',
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      
      // Filter products based on search query
      if (action.payload.trim() === '') {
        // If search query is empty, no filtering
        return;
      }
      
      const query = action.payload.toLowerCase().trim();
      state.products = mockProducts.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
      );
    },
  },
  extraReducers: (builder) => {
    // Fetch products
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
      
      // Apply search filter if there's a query
      if (state.searchQuery.trim() !== '') {
        const query = state.searchQuery.toLowerCase().trim();
        state.products = state.products.filter(product => 
          product.title.toLowerCase().includes(query) || 
          product.description.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query)
        );
      }
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch products';
    });
    
    // Fetch product by ID
    builder.addCase(fetchProductById.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProductById.fulfilled, (state, action) => {
      state.loading = false;
      state.currentProduct = action.payload;
    });
    builder.addCase(fetchProductById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to fetch product';
    });
  },
});

export const { setCategory, setSearchQuery } = productSlice.actions;

export default productSlice.reducer;