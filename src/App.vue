<script setup>
const navItems = [
  { to: "/", label: "首页" },
  { to: "/evaluate", label: "四大素养测评" },
  { to: "/map", label: "成长可视化地图" },
  { to: "/portfolio", label: "数字化作品集" },
  { to: "/industry", label: "产教融合任务" },
  { to: "/passport", label: "成长打卡护照" }
];
</script>

<template>
  <div class="app-shell">
    <header class="top-nav">
      <div class="brand">
        <div class="brand-dot"></div>
        <div>
          <h1>中职美育素养成长平台</h1>
          <p>教 · 学 · 评 · 展 一体化 · 数智赋能美育成长</p>
        </div>
      </div>
      <nav>
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" class="nav-link">
          {{ item.label }}
        </RouterLink>
      </nav>
    </header>

    <main class="container">
      <RouterView />
    </main>
  </div>
</template>

