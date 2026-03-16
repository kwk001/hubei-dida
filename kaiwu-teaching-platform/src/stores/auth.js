import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // 用户信息
      user: null,
      isAuthenticated: false,
      
      // 登录
      login: (userData) => {
        set({
          user: userData,
          isAuthenticated: true,
        })
      },
      
      // 登出
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        })
      },
      
      // 更新用户信息
      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData },
        }))
      },
      
      // 获取当前用户
      getUser: () => get().user,
      
      // 检查是否已登录
      checkAuth: () => get().isAuthenticated,
    }),
    {
      name: 'auth-storage', // localStorage 的 key
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }), // 只持久化这两个字段
    }
  )
)

export default useAuthStore
