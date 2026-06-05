<template>
  <header class="header">
    <nav>
      <NuxtLink to="/" class="logo">FakeStore</NuxtLink>
      <div class="links">
        <NuxtLink to="/">首页</NuxtLink>
        <NuxtLink to="/cart">购物车 (0)</NuxtLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>

.header {
  padding: 1rem 2rem;
  border-bottom: 1px solid #eaeaea;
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
</style>
