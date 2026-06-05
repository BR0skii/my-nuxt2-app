<template>
  <div class="home-page">
    <h1 class="page-title">所有商品</h1>

    <div class="product-grid">
      <ProductCard
        v-for="item in products"
        :key="item.id"
        :product="item"
      />
    </div>
  </div>
</template>

<script>
// Nuxt 2 会自动按需引入 components 目录下的组件，但在某些配置下可能需要手动引入
// 如果报错找不到 <ProductCard>，取消下面两行的注释
// import ProductCard from '@/components/ProductCard.vue'

export default {
  name: 'HomePage',
  // components: { ProductCard },

  // 核心魔法：asyncData 在服务端执行（首屏），或者在路由跳转前执行（客户端）
  // 它接收 Nuxt 上下文 (context) 作为参数，我们可以从中解构出之前封装的 $axios
  async asyncData({ $axios }) {
    try {
      // 因为我们在 plugins/axios.js 中拦截了 response 并返回了 response.data
      // 所以这里直接拿到的是商品数组
      const products = await $axios.$get('/products')

      // asyncData 返回的对象，会无缝合并到组件的 data() 中！
      return {
        products: products
      }
    } catch (error) {
      console.error('获取商品失败:', error)
      return {
        products: []
      }
    }
  },

  // 常规的 Vue data (可以在这里放一些不需要服务端渲染的客户端状态)
  data() {
    return {
      // asyncData 里的内容会自动合并进来，所以不需要在这里再声明 products
    }
  }
}
</script>

<style scoped>
.page-title {
  margin-bottom: 2rem;
  color: #333;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}
</style>
