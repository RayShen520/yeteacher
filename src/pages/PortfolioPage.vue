<script setup>
import { computed, ref } from "vue";
import { works } from "../data";

const categoryFilter = ref("全部");
const categories = ["全部", "艺术感知", "审美判断", "创意表达", "文化理解"];

const imageMap = {
  W001: "https://picsum.photos/seed/art001/800/520",
  W002: "https://picsum.photos/seed/art002/800/520",
  W003: "https://picsum.photos/seed/art003/800/520",
  W004: "https://picsum.photos/seed/art004/800/520",
  W005: "https://picsum.photos/seed/art005/800/520",
  W006: "https://picsum.photos/seed/art006/800/520",
  W007: "https://picsum.photos/seed/art007/800/520",
  W008: "https://picsum.photos/seed/art008/800/520",
  W009: "https://picsum.photos/seed/art009/800/520",
  W010: "https://picsum.photos/seed/art010/800/520",
  W011: "https://picsum.photos/seed/art011/800/520",
  W012: "https://picsum.photos/seed/art012/800/520"
};

const enrichedWorks = computed(() =>
  works.map((item, idx) => ({
    ...item,
    image: imageMap[item.id],
    hot: 92 - idx * 2,
    likes: 230 + idx * 11,
    views: 1800 + idx * 170
  }))
);

const visibleWorks = computed(() => {
  if (categoryFilter.value === "全部") return enrichedWorks.value;
  return enrichedWorks.value.filter((work) => work.category === categoryFilter.value);
});

const stats = computed(() => {
  const total = enrichedWorks.value.length;
  const video = enrichedWorks.value.filter((w) => w.type === "视频").length;
  const image = enrichedWorks.value.filter((w) => w.type === "图片").length;
  const model = enrichedWorks.value.filter((w) => w.type === "3D模型").length;
  return { total, image, video, model };
});

const topWorks = computed(() =>
  [...enrichedWorks.value]
    .sort((a, b) => b.hot - a.hot)
    .slice(0, 6)
    .map((item, idx) => ({ rank: idx + 1, ...item }))
);

const auditLogs = [
  { time: "09:20", item: "《城市剪影》", status: "已通过", note: "推荐入选校展首页" },
  { time: "10:05", item: "《非遗短视频》", status: "待补充", note: "建议补全字幕规范" },
  { time: "11:12", item: "《IP形象建模》", status: "已通过", note: "可推送企业项目库" },
  { time: "13:40", item: "《校园导视优化》", status: "复审中", note: "等待导师二次反馈" }
];

const qualityPanel = [
  { level: "A档", count: 18, note: "可直接进入校级展示" },
  { level: "B档", count: 26, note: "建议进行一次迭代打磨" },
  { level: "C档", count: 11, note: "重点补充表达逻辑与说明" }
];

const curationPlan = [
  { week: "第1周", action: "校园主题视觉海报专场", owner: "教研组" },
  { week: "第2周", action: "非遗故事短视频联展", owner: "媒体组" },
  { week: "第3周", action: "IP形象与文创包装陈列", owner: "设计组" },
  { week: "第4周", action: "优秀作品线上直播导览", owner: "运营组" }
];
</script>

<template>
  <section class="panel eval-page">
    <div class="panel-head">
      <p class="section-tag">0:30 - 0:40</p>
      <h2>数字化素养作品集</h2>
    </div>

    <div class="eval-kpi">
      <article>
        <p>作品总量</p>
        <h3>{{ stats.total }}</h3>
        <span>本周新增 8 件</span>
      </article>
      <article>
        <p>图片作品</p>
        <h3>{{ stats.image }}</h3>
        <span>视觉表达主力</span>
      </article>
      <article>
        <p>视频作品</p>
        <h3>{{ stats.video }}</h3>
        <span>叙事表达活跃</span>
      </article>
      <article>
        <p>3D模型</p>
        <h3>{{ stats.model }}</h3>
        <span>技术融合增强</span>
      </article>
    </div>

    <div class="filter-row">
      <button v-for="tag in categories" :key="tag" @click="categoryFilter = tag" :class="{ on: categoryFilter === tag }">
        {{ tag }}
      </button>
      <button class="export-btn">一键导出作品集</button>
    </div>

    <div class="portfolio-layout">
      <div class="card">
        <h3>精选作品画廊</h3>
        <div class="gallery-grid">
          <article v-for="work in visibleWorks" :key="work.id" class="gallery-card">
            <img :src="work.image" :alt="work.title" loading="lazy" />
            <div class="gallery-meta">
              <strong>{{ work.title }}</strong>
              <p>{{ work.student }} · {{ work.category }} · {{ work.type }}</p>
              <div class="gallery-stat">
                <span>热度 {{ work.hot }}</span>
                <span>点赞 {{ work.likes }}</span>
                <span>浏览 {{ work.views }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="card">
        <h3>热门榜与审核动态</h3>
        <div class="rank-list">
          <article v-for="item in topWorks" :key="item.id">
            <strong>TOP {{ item.rank }} · {{ item.title }}</strong>
            <p>{{ item.student }} · 热度 {{ item.hot }}</p>
            <span>{{ item.category }}</span>
          </article>
        </div>
        <div class="audit-list">
          <h4>实时审核日志</h4>
          <article v-for="log in auditLogs" :key="log.time + log.item">
            <p>{{ log.time }} · {{ log.item }}</p>
            <span>{{ log.status }}</span>
            <small>{{ log.note }}</small>
          </article>
        </div>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>作品质量分层</h3>
        <div class="rank-list">
          <article v-for="item in qualityPanel" :key="item.level">
            <strong>{{ item.level }} · {{ item.count }}件</strong>
            <p>{{ item.note }}</p>
            <span>持续更新</span>
          </article>
        </div>
      </div>
      <div class="card">
        <h3>推荐策展计划</h3>
        <div class="timeline-list">
          <article v-for="plan in curationPlan" :key="plan.week + plan.action">
            <strong>{{ plan.week }}</strong>
            <p>{{ plan.action }}</p>
            <span>{{ plan.owner }}</span>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

