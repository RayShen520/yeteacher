<script setup>
import { computed, reactive } from "vue";

const badgeState = reactive({
  艺术感知: true,
  审美判断: true,
  创意表达: false,
  文化理解: true
});

const lightCount = computed(() => Object.values(badgeState).filter(Boolean).length);

const punchRecords = [
  { date: "04-10", action: "提交成长反思", score: "+20", status: "已计入" },
  { date: "04-09", action: "完成作品复盘", score: "+18", status: "已计入" },
  { date: "04-08", action: "参与同伴互评", score: "+16", status: "已计入" },
  { date: "04-07", action: "企业任务中期汇报", score: "+25", status: "已计入" },
  { date: "04-06", action: "课堂表现优秀", score: "+14", status: "已计入" }
];

const growthBars = [
  { label: "艺术感知", value: 88 },
  { label: "审美判断", value: 84 },
  { label: "创意表达", value: 76 },
  { label: "文化理解", value: 90 }
];

const unlockRoadmap = [
  { step: "本周", goal: "补齐创意表达维度证据2份", status: "进行中" },
  { step: "下周", goal: "完成企业任务终稿并公开讲解", status: "待开始" },
  { step: "两周后", goal: "申请月度优秀成长档案", status: "待开始" }
];

const actionBoard = [
  { title: "反思深度", detail: "每次打卡补充1条可执行改进点" },
  { title: "作品迭代", detail: "每周至少完成1次版本升级" },
  { title: "协作贡献", detail: "参与2次同伴点评并给出建设性反馈" }
];
</script>

<template>
  <section class="panel eval-page final-panel">
    <div class="panel-head">
      <p class="section-tag">0:50 - 1:00</p>
      <h2>素养成长打卡护照</h2>
    </div>

    <div class="eval-kpi">
      <article>
        <p>连续打卡</p>
        <h3>15 天</h3>
        <span>稳定坚持</span>
      </article>
      <article>
        <p>成长积分</p>
        <h3>1,240</h3>
        <span>本周 +126</span>
      </article>
      <article>
        <p>徽章点亮</p>
        <h3>{{ lightCount }}/4</h3>
        <span>阶段成就已记录</span>
      </article>
      <article>
        <p>档案完成度</p>
        <h3>94%</h3>
        <span>可用于升学展示</span>
      </article>
    </div>

    <div class="passport-layout">
      <div class="card">
        <h3>成长打卡记录</h3>
        <p>最近打卡：2026-04-10</p>
        <div class="calendar">
          <span v-for="n in 21" :key="n" :class="{ hit: n % 3 !== 0 }">{{ n }}</span>
        </div>
        <p class="mentor-note">系统提示：保持7天连续打卡可解锁“坚持之星”称号。</p>
      </div>
      <div class="card">
        <h3>四大素养徽章</h3>
        <div class="badge-grid">
          <button v-for="(on, key) in badgeState" :key="key" :class="{ light: on }" @click="badgeState[key] = !on">
            {{ key }}
          </button>
        </div>
        <p class="final-slogan">数智赋能美育成长</p>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>本周打卡明细</h3>
        <div class="evidence-table">
          <div class="th">
            <span>日期</span>
            <span>行为</span>
            <span>积分</span>
          </div>
          <div class="tr" v-for="item in punchRecords" :key="item.date + item.action">
            <span>{{ item.date }}</span>
            <span>{{ item.action }} · {{ item.status }}</span>
            <span>{{ item.score }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>四维成长曲线</h3>
        <div class="growth-bars">
          <article v-for="item in growthBars" :key="item.label">
            <p>{{ item.label }}</p>
            <div class="progress"><span :style="{ width: `${item.value}%` }"></span></div>
            <strong>{{ item.value }}</strong>
          </article>
        </div>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>阶段成就墙</h3>
        <div class="rank-list">
          <article>
            <strong>创作里程碑</strong>
            <p>完成12件跨媒介作品，达成“创作达人”阶段目标。</p>
            <span>已解锁</span>
          </article>
          <article>
            <strong>文化传承任务</strong>
            <p>完成非遗主题项目并入选校展，形成可展示作品链。</p>
            <span>已解锁</span>
          </article>
          <article>
            <strong>企业协作实践</strong>
            <p>参与3次企业真实任务，评价记录已同步档案。</p>
            <span>进行中</span>
          </article>
        </div>
      </div>
      <div class="card">
        <h3>下周目标与导师寄语</h3>
        <ul class="eval-todo">
          <li>补齐“创意表达”维度徽章所需证据 2 份。</li>
          <li>完成企业任务终稿并进行一次同伴展示讲解。</li>
          <li>新增 3 条成长反思记录，形成复盘闭环。</li>
          <li>尝试提交 1 份跨媒介作品，冲刺月度推荐位。</li>
        </ul>
        <p class="mentor-note">导师寄语：你已具备稳定的艺术感知与审美判断，下一阶段请把创意优势转化为可落地成果。</p>
      </div>
    </div>

    <div class="eval-grid">
      <div class="card">
        <h3>徽章解锁路线</h3>
        <div class="timeline-list">
          <article v-for="item in unlockRoadmap" :key="item.step + item.goal">
            <strong>{{ item.step }}</strong>
            <p>{{ item.goal }}</p>
            <span>{{ item.status }}</span>
          </article>
        </div>
      </div>
      <div class="card">
        <h3>行动看板</h3>
        <div class="board-list">
          <article v-for="item in actionBoard" :key="item.title">
            <strong>{{ item.title }}</strong>
            <p>{{ item.detail }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

