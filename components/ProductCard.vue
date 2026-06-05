<template>
  <div class="product-card">
    <div class="image-wrapper">
      <img :src="product.image" :alt="product.title" />
    </div>
    <div class="info">
      <h3 class="title" :title="product.title">{{ product.title }}</h3>
      <p class="category">{{ product.category }}</p>
      <div class="bottom">
        <span class="price">${{ product.price }}</span>
        <NuxtLink :to="`/product/${product.id}`" class="btn">查看详情</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.product-card {
  border: 1px solid #eaeaea;
  border-radius: 8px;
  padding: 1rem;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  background: #fff;
}
.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.05);
}
.image-wrapper {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}
.image-wrapper img {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}
.info {
  margin-top: 1rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}
.title {
  font-size: 1rem;
  margin: 0 0 0.5rem 0;
  color: #333;
  /* 超过两行显示省略号 */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.category {
  font-size: 0.8rem;
  color: #888;
  text-transform: capitalize;
  margin: 0 0 1rem 0;
}
.bottom {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #e53935;
}
.btn {
  padding: 0.5rem 1rem;
  background-color: #333;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
  font-size: 0.9rem;
}
.btn:hover {
  background-color: #555;
}
</style>
