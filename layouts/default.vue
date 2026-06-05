<template>
  <div>
    <AppHeader />

    <main class="main-content">
      <Nuxt />
    </main>

    <footer class="footer">
      <p>© 2026 FakeStore Project. Built with Nuxt 2.</p>
    </footer>
  </div>
</template>

<style>

html, body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}
.main-content {
  max-width: 1200px;
  margin: 2rem auto;
  min-height: calc(100vh - 160px);
  padding: 0 1rem;
}
.footer {
  text-align: center;
  padding: 2rem;
  border-top: 1px solid #eaeaea;
  color: #999;
}
</style>
