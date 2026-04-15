<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import * as echarts from "echarts";
import { students } from "../data";

const studentMeta = {
  S001: { name: "林悦", className: "艺术设计1班" },
  S002: { name: "张晨", className: "数字媒体1班" },
  S003: { name: "王可", className: "学前教育2班" },
  S004: { name: "陈一诺", className: "艺术设计2班" },
  S005: { name: "赵铭", className: "数字媒体2班" },
  S006: { name: "孙雅", className: "学前教育1班" },
  S007: { name: "刘航", className: "艺术设计1班" },
  S008: { name: "何静", className: "数字媒体1班" },
  S009: { name: "周宁", className: "学前教育2班" },
  S010: { name: "吴迪", className: "艺术设计2班" }
};

const dimensions = [
  { key: "sense", label: "艺术感知" },
  { key: "judge", label: "审美判断" },
  { key: "creative", label: "创意表达" },
  { key: "culture", label: "文化理解" }
];

const selectedStudentId = ref("S003");
const radarRef = ref(null);
const compareRef = ref(null);

const selfScores = reactive({ sense: 80, judge: 78, creative: 82, culture: 79 });
const teacherScores = reactive({ sense: 84, judge: 82, creative: 80, culture: 86 });
const peerScores = reactive({ sense: 81, judge: 79, creative: 84, culture: 80 });
const companyScores = reactive({ sense: 78, judge: 80, creative: 86, culture: 77 });

let radarChart;
let compareChart;

const currentStudent = computed(() => students.find((item) => item.id === selectedStudentId.value) ?? students[0]);
const currentMeta = computed(() => studentMeta[selectedStudentId.value] ?? { name: selectedStudentId.value, className: "未知班级" });

const finalScores = computed(() =>
  dimensions.map((dim) =>
    Math.round(
      selfScores[dim.key] * 0.25 +
        teacherScores[dim.key] * 0.35 +
        peerScores[dim.key] * 0.2 +
        companyScores[dim.key] * 0.2
    )
  )
);

const totalScore = computed(() => Math.round(finalScores.value.reduce((sum, n) => sum + n, 0) / finalScores.value.length));
const rankPercent = computed(() => `${Math.max(1, 100 - Math.round((100 - totalScore.value) * 0.9))}%`);
const levelText = computed(() => (totalScore.value >= 85 ? "优秀示范" : totalScore.value >= 75 ? "稳步提升" : "重点突破"));

const diagnosis = computed(() =>
  dimensions.map((dim, index) => {
    const score = finalScores.value[index];
    const status = score >= 85 ? "优势维度" : score >= 75 ? "发展维度" : "待提升维度";
    const advice =
      status === "优势维度"
        ? "建议承担成果讲解与案例共创任务。"
        : status === "发展维度"
          ? "建议增加同伴互评频率与阶段复盘。"
          : "建议配置专项练习任务，连续2周跟踪改进。";
    return { key: dim.key, label: dim.label, score, status, advice };
  })
);

const evidenceList = computed(() => [
  { type: "课堂观察", desc: "课堂互动与表达记录", value: `${68 + (totalScore.value % 9)} 条` },
  { type: "作品档案", desc: "图像/视频/3D成果归档", value: `${10 + (totalScore.value % 6)} 份` },
  { type: "企业评价", desc: "真实任务反馈与打分", value: `${3 + (totalScore.value % 3)} 次` },
  { type: "成长打卡", desc: "阶段目标达成证明", value: `${12 + (totalScore.value % 7)} 天` }
]);

const benchmarkList = computed(() => [
  { name: "林悦", score: 90, note: "创意表达突出" },
  { name: "王可", score: 88, note: "四维均衡" },
  { name: "孙雅", score: 87, note: "文化理解进步快" },
  { name: "陈一诺", score: 85, note: "审美判断稳定" }
]);

const riskList = computed(() => [
  { item: "文化理解维度波动", level: "中", action: "安排一次非遗主题共创任务" },
  { item: "企业评与自评偏差", level: "中", action: "统一评价口径并复评" },
  { item: "阶段复盘不连续", level: "低", action: "固定每周五复盘打卡" }
]);

const renderRadar = () => {
  if (!radarRef.value) return;
  if (!radarChart) radarChart = echarts.init(radarRef.value);
  radarChart.setOption({
    animationDuration: 900,
    radar: {
      indicator: dimensions.map((d) => ({ name: d.label, max: 100 })),
      splitNumber: 4,
      axisName: { color: "#c9eeff", fontWeight: 600 },
      splitLine: { lineStyle: { color: "rgba(99,214,255,0.3)" } },
      splitArea: { areaStyle: { color: ["rgba(35,215,255,0.08)", "rgba(79,255,209,0.12)"] } }
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: finalScores.value,
            name: "综合画像",
            areaStyle: { color: "rgba(35,215,255,0.28)" },
            lineStyle: { color: "#23D7FF", width: 2 },
            symbol: "circle",
            symbolSize: 7
          }
        ]
      }
    ]
  });
};

const renderCompare = () => {
  if (!compareRef.value) return;
  if (!compareChart) compareChart = echarts.init(compareRef.value);
  compareChart.setOption({
    animationDuration: 900,
    legend: { top: 0, textStyle: { color: "#bfe9ff" } },
    grid: { top: 28, left: 35, right: 18, bottom: 20 },
    xAxis: {
      type: "category",
      data: dimensions.map((d) => d.label),
      axisLabel: { color: "#bfe9ff", fontSize: 12 }
    },
    yAxis: { type: "value", min: 50, max: 100, axisLabel: { color: "#bfe9ff" } },
    series: [
      { type: "bar", name: "自评", data: dimensions.map((d) => selfScores[d.key]), itemStyle: { color: "#6bf8dd" } },
      { type: "bar", name: "师评", data: dimensions.map((d) => teacherScores[d.key]), itemStyle: { color: "#23d7ff" } },
      { type: "bar", name: "企业评", data: dimensions.map((d) => companyScores[d.key]), itemStyle: { color: "#ffd36b" } }
    ]
  });
};

const applyStudentPreset = () => {
  const [sense, judge, creative, culture] = currentStudent.value.scores;
  selfScores.sense = Math.max(sense - 4, 55);
  selfScores.judge = Math.max(judge - 3, 55);
  selfScores.creative = Math.max(creative - 5, 55);
  selfScores.culture = Math.max(culture - 4, 55);

  teacherScores.sense = sense;
  teacherScores.judge = judge;
  teacherScores.creative = creative;
  teacherScores.culture = culture;

  peerScores.sense = Math.max(sense - 2, 55);
  peerScores.judge = Math.max(judge - 2, 55);
  peerScores.creative = Math.max(creative - 1, 55);
  peerScores.culture = Math.max(culture - 3, 55);

  companyScores.sense = Math.max(sense - 6, 55);
  companyScores.judge = Math.max(judge - 2, 55);
  companyScores.creative = Math.max(creative - 1, 55);
  companyScores.culture = Math.max(culture - 8, 55);

  nextTick(() => {
    renderRadar();
    renderCompare();
  });
};

watch(selectedStudentId, applyStudentPreset);
watch(finalScores, () => nextTick(() => {
  renderRadar();
  renderCompare();
}));

onMounted(() => {
  applyStudentPreset();
  window.addEventListener("resize", renderRadar);
  window.addEventListener("resize", renderCompare);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", renderRadar);
  window.removeEventListener("resize", renderCompare);
  radarChart?.dispose();
  compareChart?.dispose();
});
</script>

<template>
  <section class="panel eval-page">
    <div class="panel-head">
      <p class="section-tag">0:10 - 0:20</p>
      <h2>四大素养测评系统</h2>
    </div>

    <div class="eval-kpi">
      <article>
        <p>综合得分</p>
        <h3>{{ totalScore }}</h3>
        <span>{{ levelText }}</span>
      </article>
      <article>
        <p>班级排名</p>
        <h3>Top {{ rankPercent }}</h3>
        <span>较上月 +6%</span>
      </article>
      <article>
        <p>测评完整度</p>
        <h3>98%</h3>
        <span>四维证据齐全</span>
      </article>
      <article>
        <p>推荐动作</p>
        <h3>3 条</h3>
        <span>可直接下发任务</span>
      </article>
    </div>

    <div class="split-3 eval-main">
      <div class="card">
        <div class="card-head">
          <h3>多元评价输入</h3>
          <select v-model="selectedStudentId">
            <option v-for="item in students" :key="item.id" :value="item.id">
              {{ (studentMeta[item.id] && studentMeta[item.id].name) || item.id }} · {{ (studentMeta[item.id] && studentMeta[item.id].className) || "班级" }}
            </option>
          </select>
        </div>
        <p class="eval-student">{{ currentMeta.name }} · {{ currentMeta.className }}</p>
        <div class="score-item" v-for="dim in dimensions" :key="dim.key">
          <p>{{ dim.label }}</p>
          <div class="score-row">
            <label>自评 {{ selfScores[dim.key] }}</label>
            <input v-model="selfScores[dim.key]" type="range" min="50" max="100" />
          </div>
          <div class="score-row">
            <label>师评 {{ teacherScores[dim.key] }}</label>
            <input v-model="teacherScores[dim.key]" type="range" min="50" max="100" />
          </div>
        </div>
        <button class="ghost-btn" @click="applyStudentPreset">重置并生成画像</button>
      </div>

      <div class="card radar-card">
        <h3>四维素养雷达图</h3>
        <div ref="radarRef" class="radar"></div>
        <p class="score-label">综合表现：{{ levelText }}</p>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>评价主体对比</h3>
        <div ref="compareRef" class="eval-compare"></div>
      </div>

      <div class="card">
        <h3>维度诊断与建议</h3>
        <div class="diag-list">
          <article v-for="item in diagnosis" :key="item.key">
            <div class="diag-top">
              <strong>{{ item.label }}</strong>
              <span>{{ item.score }}分 · {{ item.status }}</span>
            </div>
            <p>{{ item.advice }}</p>
          </article>
        </div>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>评价证据明细</h3>
        <div class="evidence-table">
          <div class="th">
            <span>证据类型</span>
            <span>说明</span>
            <span>数量</span>
          </div>
          <div class="tr" v-for="item in evidenceList" :key="item.type">
            <span>{{ item.type }}</span>
            <span>{{ item.desc }}</span>
            <span>{{ item.value }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>AI成长建议与任务包</h3>
        <ul class="eval-todo">
          <li>建议一：以“文化理解”维度为主线，安排 2 次非遗主题调研。</li>
          <li>建议二：追加 1 个企业真实任务，聚焦创意表达落地。</li>
          <li>建议三：每周进行一次同伴互评复盘，提升审美判断稳定性。</li>
          <li>建议四：将优秀作品自动归档到“升学就业展示库”。</li>
        </ul>
        <p class="mentor-note">导师评语：本周期成长明显，建议进入“校园艺术展”主展示序列。</p>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>班级对标榜单</h3>
        <div class="rank-list">
          <article v-for="item in benchmarkList" :key="item.name">
            <strong>{{ item.name }} · {{ item.score }}分</strong>
            <p>{{ item.note }}</p>
            <span>推荐进入示范任务组</span>
          </article>
        </div>
      </div>

      <div class="card">
        <h3>风险预警面板</h3>
        <div class="board-list">
          <article v-for="risk in riskList" :key="risk.item">
            <strong>{{ risk.item }} · 风险{{ risk.level }}</strong>
            <p>处置动作：{{ risk.action }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
