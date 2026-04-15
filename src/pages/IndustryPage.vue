<script setup>
import { computed } from "vue";
import { tasks } from "../data";

const statusClass = (status) => {
  if (status === "进行中") return "tag active";
  if (status === "已完成") return "tag done";
  return "tag wait";
};

const taskStats = computed(() => ({
  open: tasks.filter((t) => t.status === "已发布").length,
  active: tasks.filter((t) => t.status === "进行中").length,
  done: tasks.filter((t) => t.status === "已完成").length
}));

const collaborationLogs = [
  { time: "09:40", company: "城市美术馆", event: "导师给出中期反馈 6 条", owner: "王导师" },
  { time: "10:15", company: "星河文创", event: "发布素材包 V2", owner: "李导师" },
  { time: "11:28", company: "青穗传媒", event: "确认终评时间", owner: "周导师" },
  { time: "14:05", company: "城市美术馆", event: "追加展示需求", owner: "王导师" }
];

const submissionList = [
  { student: "王可", task: "展陈短视频制作", quality: "A", status: "一次通过" },
  { student: "赵铭", task: "校园文创IP海报设计", quality: "B+", status: "待优化" },
  { student: "林悦", task: "非遗主题数字作品集", quality: "A-", status: "复审中" },
  { student: "张晨", task: "展陈短视频制作", quality: "A", status: "一次通过" }
];

const satisfactionPanel = [
  { company: "城市美术馆", score: 92, note: "表达质量稳定" },
  { company: "星河文创", score: 88, note: "交付速度提升" },
  { company: "青穗传媒", score: 85, note: "可视化呈现较好" }
];

const weeklyDelivery = [
  { day: "周一", value: 5 },
  { day: "周二", value: 7 },
  { day: "周三", value: 6 },
  { day: "周四", value: 8 },
  { day: "周五", value: 9 }
];
</script>

<template>
  <section class="panel eval-page">
    <div class="panel-head">
      <p class="section-tag">0:40 - 0:50</p>
      <h2>产教融合真实任务系统</h2>
    </div>

    <div class="eval-kpi">
      <article>
        <p>已发布任务</p>
        <h3>{{ taskStats.open }}</h3>
        <span>等待学生认领</span>
      </article>
      <article>
        <p>进行中任务</p>
        <h3>{{ taskStats.active }}</h3>
        <span>导师协同跟进</span>
      </article>
      <article>
        <p>已完成任务</p>
        <h3>{{ taskStats.done }}</h3>
        <span>可转化展示</span>
      </article>
      <article>
        <p>任务转化率</p>
        <h3>63.8%</h3>
        <span>较上月 +5.2%</span>
      </article>
    </div>

    <div class="tasks-layout">
      <article v-for="task in tasks" :key="task.id" class="task-card">
        <div class="task-head">
          <p>{{ task.company }}</p>
          <span :class="statusClass(task.status)">{{ task.status }}</span>
        </div>
        <h3>{{ task.title }}</h3>
        <p>企业导师：{{ task.mentor }}</p>
        <p>企业评分：{{ task.score }}</p>
        <div class="progress"><span :style="{ width: `${task.progress}%` }"></span></div>
        <button class="ghost-btn upload">提交作品</button>
      </article>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>任务流程看板</h3>
        <div class="pipeline">
          <article>
            <strong>1. 需求对齐</strong>
            <p>企业明确目标、交付格式、评价标准。</p>
          </article>
          <article>
            <strong>2. 方案设计</strong>
            <p>学生提交创意草案，导师进行方向校准。</p>
          </article>
          <article>
            <strong>3. 过程评审</strong>
            <p>中期走查 + 同伴互评，控制质量与进度风险。</p>
          </article>
          <article>
            <strong>4. 终稿转化</strong>
            <p>企业终评后自动入库，进入展示与就业素材池。</p>
          </article>
        </div>
      </div>

      <div class="card">
        <h3>企业协同日志</h3>
        <div class="timeline-list">
          <article v-for="log in collaborationLogs" :key="log.time + log.event">
            <strong>{{ log.time }}</strong>
            <p>{{ log.company }} · {{ log.event }}</p>
            <span>{{ log.owner }}</span>
          </article>
        </div>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>学生提交清单</h3>
        <div class="evidence-table">
          <div class="th">
            <span>学生</span>
            <span>任务</span>
            <span>状态</span>
          </div>
          <div class="tr" v-for="item in submissionList" :key="item.student + item.task">
            <span>{{ item.student }} · {{ item.quality }}</span>
            <span>{{ item.task }}</span>
            <span>{{ item.status }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>风险预警与处置建议</h3>
        <ul class="eval-todo">
          <li>“展陈短视频制作”排期紧张，建议增加一次中期走查。</li>
          <li>发布任务中有 1 项认领率偏低，建议补充任务示例。</li>
          <li>企业评分偏差较大，建议启用“评价口径校准”提示。</li>
          <li>高质量成果建议同步进入“升学就业作品库”。</li>
        </ul>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>企业满意度跟踪</h3>
        <div class="rank-list">
          <article v-for="item in satisfactionPanel" :key="item.company">
            <strong>{{ item.company }} · {{ item.score }}分</strong>
            <p>{{ item.note }}</p>
            <span>本周反馈有效</span>
          </article>
        </div>
      </div>
      <div class="card">
        <h3>本周交付节奏</h3>
        <div class="growth-bars">
          <article v-for="item in weeklyDelivery" :key="item.day">
            <p>{{ item.day }}</p>
            <div class="progress"><span :style="{ width: `${item.value * 10}%` }"></span></div>
            <strong>{{ item.value }}项</strong>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

