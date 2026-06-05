// store/cart.js

// 1. 定义核心状态 (必须是一个函数，避免 SSR 时多用户状态污染)
export const state = () => ({
  items: [] // 购物车商品列表，结构为：[{ id, title, price, image, quantity }]
})

// 2. 定义 Mutations (唯一改变 State 的同步地方)
export const mutations = {
  // 添加到购物车
  ADD_TO_CART (state, product) {
    const existingItem = state.items.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      // 第一次添加，注入 quantity 属性
      state.items.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      })
    }
  },
  // 从购物车移除
  REMOVE_FROM_CART (state, productId) {
    state.items = state.items.filter(item => item.id !== productId)
  },
  // 调整数量
  UPDATE_QUANTITY (state, { productId, quantity }) {
    const item = state.items.find(item => item.id === productId)
    if (item && quantity > 0) {
      item.quantity = quantity
    }
  },
  // 清空购物车
  CLEAR_CART (state) {
    state.items = []
  }
}

// 3. 定义 Getters (相当于 Store 的计算属性)
export const getters = {
  // 总件数
  cartCount (state) {
    return state.items.reduce((total, item) => total + item.quantity, 0)
  },
  // 总金额
  cartTotal (state) {
    return state.items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)
  }
}
