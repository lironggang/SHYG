<script setup lang="ts">
useHead({
  title: '团队介绍',
  meta: [
    {
      name: 'description',
      content:
        '上海悦工有限责任公司拥有50余名专业技术人员，核心团队深耕智能化弱电行业10年以上，具备丰富的项目管理和技术实施经验。',
    },
  ],
})

const team = [
  {
    name: '张伟',
    title: '创始人 & 总经理',
    desc: '从事智能化弱电行业20余年，曾主持多个大型建筑智能化项目，具有丰富的行业经验与资源。',
    avatar: 'https://ui-avatars.com/api/?name=张伟&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true',
  },
  {
    name: '李明华',
    title: '技术总监',
    desc: '精通弱电系统设计与集成，拥有一级注册建造师资格，负责公司技术标准制定与重大项目技术把关。',
    avatar: 'https://ui-avatars.com/api/?name=李明华&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true',
  },
  {
    name: '王晓燕',
    title: '设计总监',
    desc: '10年系统设计经验，擅长综合布线和智能化方案设计，曾参与设计数十个大型商业及工业项目。',
    avatar: 'https://ui-avatars.com/api/?name=王晓燕&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true',
  },
  {
    name: '陈建国',
    title: '工程部经理',
    desc: '具有10年以上弱电工程施工管理经验，主导公司工程施工规范化，确保工程质量与安全生产。',
    avatar: 'https://ui-avatars.com/api/?name=陈建国&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true',
  },
  {
    name: '刘芳',
    title: '销售总监',
    desc: '拥有丰富的B2B销售经验，深刻理解客户需求，负责公司业务拓展与客户关系维护。',
    avatar: 'https://ui-avatars.com/api/?name=刘芳&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true',
  },
  {
    name: '赵磊',
    title: '运维部经理',
    desc: '专注于弱电系统运维服务，建立完善的售后服务体系，确保客户系统长期稳定高效运行。',
    avatar: 'https://ui-avatars.com/api/?name=赵磊&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true',
  },
]

const stats = [
  { label: '专业技术人员', value: '50+' },
  { label: '持证工程师', value: '30+' },
  { label: '平均从业年限', value: '8年' },
  { label: '高级职称人员', value: '15+' },
]
</script>

<template>
  <div>
    <!-- Banner -->
    <section class="relative py-24 bg-grid overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark" />
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="tag-blue inline-block mb-4">专业团队</div>
        <h1 class="section-title text-4xl md:text-5xl mb-4">团队介绍</h1>
        <div class="divider-blue mx-auto mb-6"></div>
        <p class="section-subtitle max-w-2xl mx-auto">
          50余名专业技术人才，构成悦工稳固的技术底座
        </p>
      </div>
    </section>

    <!-- Team Stats -->
    <section class="py-16 bg-brand-mid border-y border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div
            v-for="s in stats"
            :key="s.label"
            class="text-center"
          >
            <div class="text-4xl font-bold text-brand-blue mb-2">{{ s.value }}</div>
            <div class="text-brand-muted text-sm">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Members -->
    <section class="py-20 bg-grid">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <div class="tag-blue inline-block mb-4">核心成员</div>
          <h2 class="section-title">管理团队</h2>
          <div class="divider-blue mx-auto"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="member in team"
            :key="member.name"
            class="card-glass p-8 group text-center"
          >
            <div class="relative inline-block mb-6">
              <img
                :src="member.avatar"
                :alt="member.name"
                class="w-24 h-24 rounded-full object-cover border-2 border-brand-blue/30 group-hover:border-brand-blue transition-colors"
              />
            </div>
            <h3 class="text-brand-light font-bold text-lg mb-1">{{ member.name }}</h3>
            <p class="text-brand-blue text-sm font-medium mb-4">{{ member.title }}</p>
            <p class="text-brand-muted text-sm leading-relaxed">{{ member.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Join Us -->
    <section class="py-20 bg-brand-mid">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="relative rounded-2xl bg-brand-navy border border-brand-blue/25 p-12 text-center"
        >
          <div class="relative">
            <h2 class="section-title mb-4">加入我们的团队</h2>
            <p class="text-brand-muted text-lg mb-8 max-w-2xl mx-auto">
              我们正在招募热爱智能化技术的优秀人才，共同打造行业领先的弱电系统解决方案团队。
            </p>
            <a
              href="mailto:hr@yuegong.com"
              class="btn-primary"
            >
              发送简历至 hr@yuegong.com
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
