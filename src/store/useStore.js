import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      // Authentication
      isAuthenticated: false,
      user: null,
      token: null,
      
      // Data
      categories: [],
      products: [],
      pages: [],
      
      // UI State
      isLoading: false,
      isMenuOpen: false,
      isDropdownOpen: false,
      
      // Actions
      login: (userData, token) => set({
        isAuthenticated: true,
        user: userData,
        token: token
      }),
      
      logout: () => set({
        isAuthenticated: false,
        user: null,
        token: null
      }),
      
      setCategories: (categories) => set({ categories }),
      setProducts: (products) => set({ products }),
      setPages: (pages) => set({ pages }),
      
      addCategory: (category) => set((state) => ({
        categories: [...state.categories, category]
      })),
      
      updateCategory: (id, updates) => set((state) => ({
        categories: state.categories.map(cat => 
          cat.id === id ? { ...cat, ...updates } : cat
        )
      })),
      
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter(cat => cat.id !== id)
      })),
      
      addProduct: (product) => set((state) => ({
        products: [...state.products, product]
      })),
      
      updateProduct: (id, updates) => set((state) => ({
        products: state.products.map(prod => 
          prod.id === id ? { ...prod, ...updates } : prod
        )
      })),
      
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(prod => prod.id !== id)
      })),
      
      setLoading: (loading) => set({ isLoading: loading }),
      setMenuOpen: (open) => set({ isMenuOpen: open }),
      setDropdownOpen: (open) => set({ isDropdownOpen: open }),
      
      // Computed values
      getProductsByCategory: (categoryId) => {
        const state = get()
        return state.products.filter(prod => prod.categoryId === categoryId)
      },
      
      getCategoryById: (id) => {
        const state = get()
        return state.categories.find(cat => cat.id === id)
      },
      
      getProductById: (id) => {
        const state = get()
        return state.products.find(prod => prod.id === id)
      }
    }),
    {
      name: 'food-cms-store',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token,
        categories: state.categories,
        products: state.products,
        pages: state.pages
      })
    }
  )
)
