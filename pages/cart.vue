<template>
  <div class="cart-page">
    <h1 class="page-title">我的购物车</h1>

    <div v-if="cartItems.length === 0" class="empty-cart">
      <p>您的购物车空空如也 🛒</p>
      <NuxtLink to="/" class="go-shopping-btn">去选购商品</NuxtLink>
    </div>

    <div v-else class="cart-container">
      <div class="cart-list">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <div class="item-img">
            <img :src="item.image" :alt="item.title" />
          </div>

          <div class="item-details">
            <NuxtLink :to="`/product/${item.id}`" class="item-title">
              {{ item.title }}
            </NuxtLink>
            <p class="item-price">${{ item.price }}</p>
          </div>

          <div class="item-quantity">
            <button
              class="qty-btn"
              :disabled="item.quantity <= 1"
              @click="changeQty(item.id, item.quantity - 1)"
            >-</button>
            <span class="qty-num">{{ item.quantity }}</span>
            <button
              class="qty-btn"
              @click="changeQty(item.id, item.quantity + 1)"
            >+</button>
          </div>

          <div class="item-actions">
            <span class="item-subtotal">${{ (item.price * item.quantity).toFixed(2) }}</span>
            <button class="remove-btn" @click="removeItem(item.id)">删除</button>
          </div>
        </div>

        <div class="list-footer">
          <button class="clear-btn" @click="clearCart">清空购物车</button>
        </div>
      </div>

      <div class="cart-summary">
        <h3>订单摘要</h3>
        <div class="summary-row">
          <span>商品总件数:</span>
          <strong>{{ cartCount }} 件</strong>
        </div>
        <div class="summary-row">
          <span>应付总金额:</span>
          <span class="total-price">${{ cartTotal }}</span>
        </div>
        <button class="checkout-btn" @click="handleCheckout">立即结算</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CartPage',

  // 注意：购物车数据是保存在客户端的 Vuex 里的（或者由后续的本地持久化提供）
  // 这种纯客户端状态不需要、也不应该放在 asyncData 服务端请求中，直接用常规 computed 读取即可
  computed: {
    cartItems() {
      return this.$store.state.cart.items
    },
    cartCount() {
      return this.$store.getters['cart/cartCount']
    },
    cartTotal() {
      return this.$store.getters['cart/cartTotal']
    }
  },

  methods: {
    // 修改数量
    changeQty(productId, newQty) {
      this.$store.commit('cart/UPDATE_QUANTITY', { productId, quantity: newQty })
    },
    // 删除单项
    removeItem(productId) {
      if (confirm('确定要从购物车中移除该商品吗？')) {
        this.$store.commit('cart/REMOVE_FROM_CART', productId)
      }
    },
    // 清空购物车
    clearCart() {
      if (confirm('确定要清空购物车吗？')) {
        this.$store.commit('cart/CLEAR_CART')
      }
    },
    // 模拟结算
    handleCheckout() {
      alert(`功能开发中！即将为您结算 $${this.cartTotal}`)
    }
  }
}
</script>

<style scoped>
.cart-page {
  padding: 1rem 0;
}
.page-title {
  margin-bottom: 2rem;
  color: #333;
}
.empty-cart {
  text-align: center;
  padding: 4rem 0;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.empty-cart p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 1.5rem;
}
.go-shopping-btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  background-color: #3B8070;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
}

/* 布局平衡 */
.cart-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
@media (min-width: 992px) {
  .cart-container {
    flex-direction: row;
    align-items: flex-start;
  }
  .cart-list {
    flex: 2;
  }
  .cart-summary {
    flex: 1;
  }
}

/* 商品列表条目 */
.cart-list {
  background: #fff;
  border-radius: 8px;
  padding: 1rem 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.cart-item {
  display: flex;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 1px solid #eee;
}
.item-img {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.item-img img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.item-details {
  flex: 1;
  padding: 0 1.5rem;
}
.item-title {
  font-size: 1rem;
  color: #333;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.item-title:hover {
  color: #3B8070;
}
.item-price {
  color: #888;
  margin: 0.5rem 0 0 0;
}

/* 数量加减 */
.item-quantity {
  display: flex;
  align-items: center;
  margin: 0 1.5rem;
}
.qty-btn {
  width: 30px;
  height: 30px;
  background: #f5f5f5;
  border: 1px solid #ddd;
  cursor: pointer;
  font-size: 1.1rem;
}
.qty-btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.qty-num {
  width: 40px;
  text-align: center;
  font-weight: bold;
}

/* 操作与小计 */
.item-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
  min-width: 100px;
}
.item-subtotal {
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
}
.remove-btn {
  background: none;
  border: none;
  color: #e53935;
  cursor: pointer;
  padding: 0;
}
.remove-btn:hover {
  text-decoration: underline;
}

.list-footer {
  padding-top: 1rem;
}
.clear-btn {
  background: none;
  border: 1px solid #ccc;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  color: #666;
}
.clear-btn:hover {
  background: #f5f5f5;
}

/* 结算卡片 */
.cart-summary {
  background: #fff;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.cart-summary h3 {
  margin-top: 0;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.75rem;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  margin: 1rem 0;
  font-size: 1.05rem;
}
.total-price {
  font-size: 1.4rem;
  font-weight: bold;
  color: #e53935;
}
.checkout-btn {
  width: 100%;
  padding: 1rem;
  background: #3B8070;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 1rem;
}
.checkout-btn:hover {
  background: #2c6356;
}
</style>
