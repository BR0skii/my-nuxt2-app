<template>
  <header class="header">
    <nav>
      <NuxtLink to="/" class="logo">FakeStore</NuxtLink>
      <div class="links">
        <NuxtLink to="/">首页</NuxtLink>
        <NuxtLink to="/cart" class="cart-link">
          购物车 <span>({{ cartCount }})</span>
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  computed: {
    cartCount() {
      // 实时读取 Vuex 中的购物车总数
      return this.$store.getters['cart/cartCount']
    }
  }
}
</script>

<style scoped>
/* --- 基础布局样式 (第二步) --- */
.header {
  padding: 1rem 2rem;
  border-bottom: 1px solid #eaeaea;
  background-color: #fff;
}
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: #333;
}
.links a {
  margin-left: 1.5rem;
  text-decoration: none;
  color: #666;
}
.links a:hover {
  color: #3B8070;
}

/* --- 购物车高亮样式 (第六步) --- */
.cart-link span {
  font-weight: bold;
  color: #3B8070;
}
</style>
