<template>
  <div class="product-detail">
    <NuxtLink to="/" class="back-link">← 返回商品列表</NuxtLink>

    <div class="detail-container">
      <div class="image-section">
        <img :src="product.image" :alt="product.title" />
      </div>

      <div class="info-section">
        <h1 class="title">{{ product.title }}</h1>
        <p class="category">分类: {{ product.category }}</p>

        <div class="rating">
          ⭐ {{ product.rating.rate }} ({{ product.rating.count }} 条评价)
        </div>

        <p class="description">{{ product.description }}</p>

        <div class="price-action">
          <span class="price">${{ product.price }}</span>
          <button class="add-cart-btn" @click="addToCart">加入购物车</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductDetail',

  // 1. 获取动态路由参数并请求数据
  async asyncData({ $axios, params, error }) {
    try {
      // params.id 就能直接拿到 URL 里的动态 ID
      const product = await $axios.$get(`/products/${params.id}`)

      return {
        product: product
      }
    } catch (err) {
      // 如果输入的 ID 不存在（比如 /product/9999），抛出 404
      error({ statusCode: 404, message: '商品不存在' })
    }
  },

  // 2. Nuxt 核心杀手锏：动态 SEO TDK (Title, Description, Keywords)
  head() {
    return {
      title: `${this.product.title} - FakeStore`,
      meta: [
        {
          hid: 'description', // hid 是唯一标识，防止覆盖默认配置
          name: 'description',
          content: this.product.description.substring(0, 150) + '...' // 截取前150字作为页面描述
        }
      ]
    }
  },

  // pages/product/_id.vue 中的 methods 部分
  methods: {
    addToCart() {
      // 提交 mutation 到 cart 模块的 ADD_TO_CART
      this.$store.commit('cart/ADD_TO_CART', this.product)
      
      // 简易的成功提示（后续可以换成更漂亮的 Notification 组件）
      alert(`成功将 ${this.product.title} 加入购物车！`)
    }
  }
}
</script>

<style scoped>
.product-detail {
  padding: 2rem 0;
}
.back-link {
  display: inline-block;
  margin-bottom: 2rem;
  color: #666;
  text-decoration: none;
}
.back-link:hover {
  color: #3B8070;
}
.detail-container {
  display: flex;
  gap: 4rem;
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.image-section {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  border: 1px solid #eaeaea;
  border-radius: 8px;
}
.image-section img {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
}
.info-section {
  flex: 1.5;
  display: flex;
  flex-direction: column;
}
.title {
  font-size: 2rem;
  margin: 0 0 1rem 0;
  color: #333;
}
.category {
  color: #888;
  text-transform: capitalize;
  margin: 0 0 1rem 0;
}
.rating {
  font-size: 0.9rem;
  color: #f39c12;
  margin-bottom: 1.5rem;
}
.description {
  line-height: 1.6;
  color: #555;
  margin-bottom: 2rem;
  flex-grow: 1;
}
.price-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 2rem;
  border-top: 1px solid #eaeaea;
}
.price {
  font-size: 2.5rem;
  font-weight: bold;
  color: #e53935;
}
.add-cart-btn {
  background-color: #3B8070;
  color: white;
  border: none;
  padding: 1rem 3rem;
  font-size: 1.2rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.add-cart-btn:hover {
  background-color: #2c6356;
}

/* 简单的响应式适配 */
@media (max-width: 768px) {
  .detail-container {
    flex-direction: column;
    gap: 2rem;
  }
  .image-section img {
    max-height: 300px;
  }
}
</style>
