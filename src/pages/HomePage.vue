<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import * as echarts from "echarts";
import { bannerSlides } from "../data";

const slideIndex = ref(0);
let timer;

const overviewCards = [
  { label: "平台活跃学生", value: "1,286", trend: "+12.3%" },
  { label: "本周评价记录", value: "9,420", trend: "+21.7%" },
  { label: "作品归档总量", value: "3,152", trend: "+8.6%" },
  { label: "企业任务接入", value: "248", trend: "+15.2%" }
];

const loopFlow = [
  { name: "教", desc: "课程目标、课堂行为、过程记录同步入库" },
  { name: "学", desc: "学习轨迹、作业成果、项目实践完整沉淀" },
  { name: "评", desc: "自评、互评、师评、企业评四维协同诊断" },
  { name: "展", desc: "作品归档、成长护照、升学就业展示联动" }
];

const quickActions = [
  { title: "进入四大素养测评", to: "/evaluate", text: "快速生成个人画像与班级对比报告" },
  { title: "查看成长可视化地图", to: "/map", text: "追踪感知-习得-创生三阶段提升轨迹" },
  { title: "打开数字化作品集", to: "/portfolio", text: "按素养分类展示图片、视频与3D成果" }
];

const cockpitScores = [
  { label: "艺术感知", value: 80.5, color: "#27d9ff" },
  { label: "审美判断", value: 82.3, color: "#52ffd4" },
  { label: "创意表达", value: 84.1, color: "#ffd36b" }
];

const wordCloudTags = [
  { text: "尊重学生", weight: 30, highlight: true },
  { text: "活力", weight: 24, highlight: false },
  { text: "超越自我", weight: 22, highlight: true },
  { text: "有趣", weight: 20, highlight: false },
  { text: "成长", weight: 18, highlight: false },
  { text: "专注", weight: 17, highlight: false },
  { text: "人文关怀", weight: 16, highlight: true },
  { text: "协作", weight: 15, highlight: false },
  { text: "复盘", weight: 18, highlight: false },
  { text: "进步", weight: 16, highlight: false },
  { text: "自律", weight: 14, highlight: false },
  { text: "突破", weight: 19, highlight: true }
];

const progressBoard = [
  { label: "课堂参与度", value: 87, gradient: "linear-gradient(90deg, #0ed6ff, #2cf2d1)" },
  { label: "任务达成度", value: 91, gradient: "linear-gradient(90deg, #38d9ff, #75ffb8)" },
  { label: "创意表达力", value: 88, gradient: "linear-gradient(90deg, #ffdf7d, #ffc238)" },
  { label: "协作与复盘", value: 85, gradient: "linear-gradient(90deg, #49d7ff, #66b1ff)" }
];

const enhancedSummary = [
  { label: "周活跃学生", value: "1,356", note: "+5.4%" },
  { label: "综合达标率", value: "86.7%", note: "+2.1%" },
  { label: "任务转化率", value: "63.8%", note: "+4.8%" },
  { label: "预警人数", value: "23", note: "-6人" }
];

const chartTrendRef = ref(null);
const chartCompareRef = ref(null);
const chartHeatRef = ref(null);
const chartFunnelRef = ref(null);
const chartWorkRef = ref(null);
const chartRankRef = ref(null);

let trendChart;
let compareChart;
let heatChart;
let funnelChart;
let workChart;
let rankChart;

const trendWeeks = ["第1周", "第2周", "第3周", "第4周", "第5周", "第6周", "第7周", "第8周"];
const trendAvg = [71, 73, 74, 76, 78, 80, 82, 84];
const trendTarget = [72, 74, 75, 77, 79, 81, 83, 85];

const compareDimensions = ["艺术感知", "审美判断", "创意表达", "文化理解"];
const compareSelf = [84, 82, 88, 83];
const compareTeacher = [81, 80, 85, 86];
const compareCompany = [78, 79, 83, 81];

const heatXAxis = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"];
const heatYAxis = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
const heatMatrix = [
  [42, 56, 32, 65, 74, 49, 23],
  [37, 58, 39, 69, 72, 46, 26],
  [41, 60, 44, 71, 80, 53, 30],
  [45, 63, 47, 74, 86, 57, 35],
  [43, 59, 41, 70, 82, 55, 31],
  [40, 54, 36, 67, 76, 51, 28],
  [28, 36, 24, 48, 57, 39, 21]
];
const heatValues = heatMatrix.flatMap((row, yIndex) =>
  row.map((value, xIndex) => [xIndex, yIndex, value])
);
const heatInsights = [
  { label: "高峰时段", value: "周四 16:00", note: "活跃值 86" },
  { label: "稳定区间", value: "14:00-18:00", note: "整体高于 70" },
  { label: "建议动作", value: "强化晚间任务", note: "18:00 后活跃下降明显" }
];

const funnelValues = [
  { value: 260, name: "任务发布" },
  { value: 228, name: "学生认领" },
  { value: 194, name: "提交成果" },
  { value: 165, name: "通过审核" }
];

const workType = ["图片", "视频", "3D模型"];
const workClassA = [42, 24, 16];
const workClassB = [37, 27, 12];
const workClassC = [33, 22, 10];

const rankNames = ["王可", "林悦", "孙雅", "赵铭", "陈一诺", "张晨", "周宁", "刘航"];
const rankScores = [92, 90, 88, 87, 86, 84, 83, 81];

const todayNews = computed(() => [
  `今日轮播主题：${bannerSlides[slideIndex.value].title}`,
  "企业导师新增点评 27 条，重点集中在创意表达维度。",
  "“校园美育周”专题作品征集已开启，截止日期 2026-04-20。",
  "系统建议：本周优先推进文化理解维度跨学科任务。"
]);

const baseChartOption = {
  textStyle: { color: "#cceeff" },
  grid: { top: 38, left: 45, right: 18, bottom: 30 }
};

const renderEnhancedCharts = () => {
  if (chartTrendRef.value) {
    trendChart = trendChart || echarts.init(chartTrendRef.value);
    trendChart.setOption({
      ...baseChartOption,
      tooltip: { trigger: "axis" },
      legend: { top: 4, textStyle: { color: "#bfe9ff" } },
      xAxis: { type: "category", data: trendWeeks, axisLabel: { color: "#bfe9ff" } },
      yAxis: { type: "value", min: 68, max: 90, axisLabel: { color: "#bfe9ff" }, splitLine: { lineStyle: { color: "rgba(97,218,255,0.2)" } } },
      series: [
        { type: "line", name: "班级均值", data: trendAvg, smooth: true, symbolSize: 7, lineStyle: { color: "#2ce2ff", width: 2 }, areaStyle: { color: "rgba(44,226,255,0.18)" } },
        { type: "line", name: "目标线", data: trendTarget, smooth: true, symbolSize: 6, lineStyle: { color: "#ffd36b", width: 2 }, itemStyle: { color: "#ffd36b" } }
      ]
    });
  }

  if (chartCompareRef.value) {
    compareChart = compareChart || echarts.init(chartCompareRef.value);
    compareChart.setOption({
      ...baseChartOption,
      tooltip: { trigger: "axis" },
      legend: { top: 4, textStyle: { color: "#bfe9ff" } },
      xAxis: { type: "category", data: compareDimensions, axisLabel: { color: "#bfe9ff" } },
      yAxis: { type: "value", min: 60, max: 95, axisLabel: { color: "#bfe9ff" }, splitLine: { lineStyle: { color: "rgba(97,218,255,0.2)" } } },
      series: [
        { type: "bar", name: "自评", data: compareSelf, itemStyle: { color: "#69f5da" } },
        { type: "bar", name: "师评", data: compareTeacher, itemStyle: { color: "#2ce2ff" } },
        { type: "bar", name: "企业评", data: compareCompany, itemStyle: { color: "#ffd36b" } }
      ]
    });
  }

  if (chartHeatRef.value) {
    heatChart = heatChart || echarts.init(chartHeatRef.value);
    heatChart.setOption({
      ...baseChartOption,
      tooltip: {
        formatter: ({ data }) => `${heatYAxis[data[1]]} ${heatXAxis[data[0]]}<br/>活跃值 ${data[2]}`
      },
      xAxis: { type: "category", data: heatXAxis, axisLabel: { color: "#bfe9ff" } },
      yAxis: { type: "category", data: heatYAxis, axisLabel: { color: "#bfe9ff" } },
      visualMap: {
        min: 20,
        max: 90,
        orient: "horizontal",
        right: 18,
        top: 6,
        textStyle: { color: "#bfe9ff" },
        inRange: { color: ["#0f3f62", "#2ce2ff", "#7cffc0"] }
      },
      series: [
        {
          type: "heatmap",
          data: heatValues,
          progressive: 200,
          emphasis: { itemStyle: { borderColor: "#fff", borderWidth: 1 } }
        }
      ]
    });
  }

  if (chartFunnelRef.value) {
    funnelChart = funnelChart || echarts.init(chartFunnelRef.value);
    funnelChart.setOption({
      tooltip: { trigger: "item" },
      series: [
        {
          type: "funnel",
          left: "12%",
          top: 10,
          bottom: 10,
          width: "76%",
          min: 0,
          max: 260,
          sort: "descending",
          gap: 2,
          label: { color: "#d9f4ff" },
          itemStyle: { borderColor: "rgba(1,20,42,0.8)", borderWidth: 2 },
          data: [
            { ...funnelValues[0], itemStyle: { color: "#2ce2ff" } },
            { ...funnelValues[1], itemStyle: { color: "#58f7d1" } },
            { ...funnelValues[2], itemStyle: { color: "#8beab8" } },
            { ...funnelValues[3], itemStyle: { color: "#ffd36b" } }
          ]
        }
      ]
    });
  }

  if (chartWorkRef.value) {
    workChart = workChart || echarts.init(chartWorkRef.value);
    workChart.setOption({
      ...baseChartOption,
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#bfe9ff" } },
      xAxis: { type: "category", data: workType, axisLabel: { color: "#bfe9ff" } },
      yAxis: { type: "value", axisLabel: { color: "#bfe9ff" }, splitLine: { lineStyle: { color: "rgba(97,218,255,0.2)" } } },
      series: [
        { type: "bar", stack: "total", name: "高一", data: workClassA, itemStyle: { color: "#27d9ff" } },
        { type: "bar", stack: "total", name: "高二", data: workClassB, itemStyle: { color: "#52ffd4" } },
        { type: "bar", stack: "total", name: "高三", data: workClassC, itemStyle: { color: "#ffd36b" } }
      ]
    });
  }

  if (chartRankRef.value) {
    rankChart = rankChart || echarts.init(chartRankRef.value);
    rankChart.setOption({
      ...baseChartOption,
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
      xAxis: { type: "value", min: 75, max: 95, axisLabel: { color: "#bfe9ff" }, splitLine: { lineStyle: { color: "rgba(97,218,255,0.2)" } } },
      yAxis: { type: "category", data: rankNames, axisLabel: { color: "#bfe9ff" }, inverse: true },
      series: [
        {
          type: "bar",
          data: rankScores,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: "#28dcff" },
              { offset: 1, color: "#52ffd4" }
            ])
          },
          label: { show: true, position: "right", color: "#d7f7ff" }
        }
      ]
    });
  }
};

onMounted(() => {
  timer = setInterval(() => {
    slideIndex.value = (slideIndex.value + 1) % bannerSlides.length;
  }, 2800);

  renderEnhancedCharts();
  window.addEventListener("resize", renderEnhancedCharts);
});

onBeforeUnmount(() => {
  clearInterval(timer);
  window.removeEventListener("resize", renderEnhancedCharts);
  trendChart?.dispose();
  compareChart?.dispose();
  heatChart?.dispose();
  funnelChart?.dispose();
  workChart?.dispose();
  rankChart?.dispose();
});
</script>

<template>
  <section class="home-stack">
    <section class="panel hero-panel">
      <div class="hero-left">
        <p class="section-tag">0:00 - 0:10 首页总览</p>
        <h2>构建以四大核心素养为评价轴心的美育成长平台</h2>
        <p class="sub">
          围绕“教-学-评-展”一体化闭环，打通课程学习、成长评价与成果展示，
          让学生成长路径可见、可证、可复盘。
        </p>
        <RouterLink class="main-btn nav-link-btn" to="/evaluate">进入学生成长档案</RouterLink>
      </div>
      <div class="hero-right">
        <div class="slide-card">
          <p class="slide-index">0{{ slideIndex + 1 }}</p>
          <h3>{{ bannerSlides[slideIndex].title }}</h3>
          <p>{{ bannerSlides[slideIndex].desc }}</p>
        </div>
      </div>
      <div class="core-grid">
        <article v-for="item in bannerSlides" :key="item.title">
          <h4>{{ item.title }}</h4>
          <p>{{ item.desc }}</p>
        </article>
      </div>
    </section>

    <section class="eval-kpi">
      <article v-for="item in overviewCards" :key="item.label">
        <p>{{ item.label }}</p>
        <h3>{{ item.value }}</h3>
        <span>{{ item.trend }}</span>
      </article>
    </section>

    <section class="dashboard-grid">
      <article class="card dashboard-main">
        <h3>进步学生档案</h3>
        <div class="ring-grid">
          <div v-for="item in cockpitScores" :key="item.label" class="ring-item">
            <div class="score-ring" :style="{ '--score': item.value, '--ring-color': item.color }">
              <span>{{ item.value }}</span>
            </div>
            <p>{{ item.label }}</p>
          </div>
        </div>
      </article>

      <article class="card dashboard-side">
        <h3>成长关键词</h3>
        <div class="word-cloud">
          <span
            v-for="tag in wordCloudTags"
            :key="tag.text"
            class="word-tag"
            :style="{
              fontSize: `${12 + tag.weight * 0.5}px`,
              opacity: Math.min(0.98, 0.45 + tag.weight / 55),
              color: tag.highlight ? '#ffe48f' : '#d4f3ff'
            }"
          >
            {{ tag.text }}
          </span>
        </div>
      </article>

      <article class="card dashboard-trend">
        <h3>周度表现指标</h3>
        <div class="trend-bars">
          <article v-for="item in progressBoard" :key="item.label">
            <p>{{ item.label }}</p>
            <div class="progress dashboard-progress">
              <span :style="{ width: `${item.value}%`, background: item.gradient }"></span>
            </div>
            <strong>{{ item.value }}</strong>
          </article>
        </div>
      </article>
    </section>

    <section class="panel enhanced-viz-panel">
      <div class="panel-head">
        <p class="section-tag">0:10 - 0:30 可视化增强</p>
        <h2>成长数据驾驶舱</h2>
      </div>

      <div class="enhanced-kpi-row">
        <article v-for="item in enhancedSummary" :key="item.label" class="enhanced-kpi-item">
          <p>{{ item.label }}</p>
          <h3>{{ item.value }}</h3>
          <span>{{ item.note }}</span>
        </article>
      </div>

      <div class="viz-plus-grid">
        <article class="card viz-card">
          <h3>近8周成长趋势</h3>
          <div ref="chartTrendRef" class="chart-box"></div>
        </article>

        <article class="card viz-card">
          <h3>三方评价对比</h3>
          <div ref="chartCompareRef" class="chart-box"></div>
        </article>

        <article class="card viz-card">
          <h3>学习活跃热力图</h3>
          <div ref="chartHeatRef" class="chart-box"></div>
          <div class="heat-insight-list">
            <article v-for="item in heatInsights" :key="item.label">
              <strong>{{ item.label }}：{{ item.value }}</strong>
              <p>{{ item.note }}</p>
            </article>
          </div>
        </article>

        <article class="card viz-card">
          <h3>任务流程转化漏斗</h3>
          <div ref="chartFunnelRef" class="chart-box"></div>
        </article>

        <article class="card viz-card">
          <h3>作品类型结构分布</h3>
          <div ref="chartWorkRef" class="chart-box"></div>
        </article>

        <article class="card viz-card">
          <h3>班级进步排行榜</h3>
          <div ref="chartRankRef" class="chart-box"></div>
        </article>
      </div>
    </section>

    <section class="home-grid">
      <article class="card">
        <h3>教-学-评-展闭环流程</h3>
        <div class="loop-grid">
          <div v-for="(item, idx) in loopFlow" :key="item.name" class="loop-item">
            <span>{{ idx + 1 }}</span>
            <strong>{{ item.name }}</strong>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </article>

      <article class="card">
        <h3>今日平台播报</h3>
        <ul class="news-list">
          <li v-for="text in todayNews" :key="text">{{ text }}</li>
        </ul>
      </article>
    </section>

    <section class="home-grid">
      <article class="card">
        <h3>快速入口</h3>
        <div class="quick-list">
          <RouterLink v-for="item in quickActions" :key="item.title" :to="item.to" class="quick-item">
            <strong>{{ item.title }}</strong>
            <p>{{ item.text }}</p>
          </RouterLink>
        </div>
      </article>

      <article class="card">
        <h3>本周成果快照</h3>
        <div class="snapshot-list">
          <p>优秀作品上墙：12 件</p>
          <p>班级成长报告生成：38 份</p>
          <p>企业任务完结：22 项</p>
          <p>成长徽章点亮：176 次</p>
        </div>
      </article>
    </section>
  </section>
</template>

