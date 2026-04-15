<script setup>
import { computed, ref } from "vue";
import { students } from "../data";

const selectedStudentId = ref("S003");
const currentStudent = computed(() => students.find((item) => item.id === selectedStudentId.value) ?? students[0]);

const stageCards = computed(() => {
  const s = currentStudent.value.stage;
  return [
    { key: "感知", score: s[0], homework: 7, classAct: "积极", activity: 4, goal: "观察记录与审美词汇积累" },
    { key: "习得", score: s[1], homework: 9, classAct: "良好", activity: 6, goal: "方法应用与课堂实践反馈" },
    { key: "创生", score: s[2], homework: 11, classAct: "优秀", activity: 8, goal: "真实任务创作与表达转化" }
  ];
});

const growth = computed(() => stageCards.value[2].score - stageCards.value[0].score);
const riskLevel = computed(() => (growth.value >= 12 ? "低风险" : growth.value >= 8 ? "中风险" : "需关注"));

const milestoneList = computed(() => [
  { time: "第2周", event: "完成《视觉观察日记》", status: "已达成" },
  { time: "第4周", event: "参与班级互评工作坊", status: "已达成" },
  { time: "第6周", event: "提交企业任务初稿", status: "进行中" },
  { time: "第8周", event: "入选校园数字作品展", status: "待解锁" }
]);

const signalBoard = computed(() => [
  { label: "连续打卡", value: "15天", note: "学习节奏稳定" },
  { label: "作品迭代", value: "7次", note: "反馈吸收较快" },
  { label: "跨学科协作", value: "3次", note: "建议继续增加" },
  { label: "阶段复盘", value: "6次", note: "复盘质量良好" }
]);

const comparePanel = computed(() => [
  { dim: "艺术感知", me: 84, cls: 79 },
  { dim: "审美判断", me: 81, cls: 78 },
  { dim: "创意表达", me: 88, cls: 82 },
  { dim: "文化理解", me: 86, cls: 80 }
]);
</script>

<template>
  <section class="panel eval-page">
    <div class="panel-head">
      <p class="section-tag">0:20 - 0:30</p>
      <h2>素养成长可视化地图</h2>
    </div>

    <div class="card-head map-select">
      <h3>成长路径学生视角</h3>
      <select v-model="selectedStudentId">
        <option v-for="item in students" :key="item.id" :value="item.id">{{ item.name }} · {{ item.className }}</option>
      </select>
    </div>

    <div class="eval-kpi">
      <article>
        <p>阶段总提升</p>
        <h3>+{{ growth }}</h3>
        <span>感知→创生</span>
      </article>
      <article>
        <p>当前风险等级</p>
        <h3>{{ riskLevel }}</h3>
        <span>系统自动预警</span>
      </article>
      <article>
        <p>关键任务节点</p>
        <h3>31 个</h3>
        <span>覆盖课堂与项目</span>
      </article>
      <article>
        <p>班级均值对比</p>
        <h3>+4 分</h3>
        <span>领先同班均值</span>
      </article>
    </div>

    <div class="stage-line">
      <div class="line"></div>
      <article v-for="(item, idx) in stageCards" :key="item.key" :style="{ animationDelay: `${idx * 0.2}s` }">
        <div class="node">{{ idx + 1 }}</div>
        <h3>{{ item.key }}</h3>
        <p>阶段得分：{{ item.score }}</p>
        <p>作业完成：{{ item.homework }} 次</p>
        <p>课堂表现：{{ item.classAct }}</p>
        <p>活动参与：{{ item.activity }} 场</p>
        <p>阶段目标：{{ item.goal }}</p>
        <div class="progress"><span :style="{ width: `${item.score}%` }"></span></div>
      </article>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>成长里程碑时间线</h3>
        <div class="timeline-list">
          <article v-for="item in milestoneList" :key="item.time + item.event">
            <strong>{{ item.time }}</strong>
            <p>{{ item.event }}</p>
            <span>{{ item.status }}</span>
          </article>
        </div>
      </div>
      <div class="card">
        <h3>系统建议</h3>
        <ul class="eval-todo">
          <li>在“创生”阶段增加一次跨专业共创任务，提升迁移能力。</li>
          <li>每周固定一次成长复盘，持续跟踪文化理解维度波动。</li>
          <li>将里程碑证据同步到成长护照，形成可展示成果链路。</li>
          <li>建议教师在第7周前完成一次阶段访谈，降低进度风险。</li>
        </ul>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>成长信号看板</h3>
        <div class="rank-list">
          <article v-for="item in signalBoard" :key="item.label">
            <strong>{{ item.label }} · {{ item.value }}</strong>
            <p>{{ item.note }}</p>
            <span>本周追踪中</span>
          </article>
        </div>
      </div>
      <div class="card">
        <h3>个人-班级维度对比</h3>
        <div class="growth-bars">
          <article v-for="item in comparePanel" :key="item.dim">
            <p>{{ item.dim }}</p>
            <div class="progress"><span :style="{ width: `${item.me}%` }"></span></div>
            <strong>{{ item.me }} / 班均{{ item.cls }}</strong>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

