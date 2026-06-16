<script setup lang="ts">
useHead({
  title: '首页',
  meta: [
    {
      name: 'description',
      content:
        '上海悦工有限责任公司，专业从事智能化弱电系统的设计、施工与维护，为企业提供一体化智能建筑解决方案，服务于商业、工业、医疗等多个领域。',
    },
    { property: 'og:title', content: '首页 | 上海悦工有限责任公司' },
  ],
})

const stats = [
  { value: '15+', label: '年行业经验' },
  { value: '500+', label: '成功项目' },
  { value: '200+', label: '服务企业' },
  { value: '50+', label: '专业团队' },
]

const services = [
  {
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" /></svg>`,
    title: '智能系统设计',
    desc: '基于建筑特性与业务需求，提供综合布线、安防、楼宇自控等系统的专业设计方案，确保系统架构最优化。',
    to: '/services',
  },
  {
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`,
    title: '工程施工',
    desc: '具备专业施工资质，严格按照国家标准规范施工，确保工程质量与安全，按时交付高质量智能化工程。',
    to: '/services',
  },
  {
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
    title: '运维维护',
    desc: '提供7×24小时系统监控和快速响应维保服务，定期巡检，确保智能系统长期稳定运行，降低运营成本。',
    to: '/services',
  },
]

const cases = [
  {
    title: '某大型办公楼智能化改造',
    tag: '综合布线',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=640&q=80',
    to: '/cases',
  },
  {
    title: '工业园区安防监控系统',
    tag: '安防系统',
    img: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=640&q=80',
    to: '/cases',
  },
  {
    title: '某三甲医院弱电工程',
    tag: '医疗智能化',
    img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=640&q=80',
    to: '/cases',
  },
]
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section
      class="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-grid"
    >
      <!-- Background gradient -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-mid to-brand-navy/60"
      />

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="max-w-3xl">
          <div class="tag-blue mb-6">智能化弱电系统专家 · 成立于2010年</div>
          <h1
            class="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-light leading-tight mb-6"
          >
            智联未来
            <span class="text-brand-blue">筑稳基础</span>
          </h1>
          <p class="text-brand-muted text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl">
            上海悦工有限责任公司，专注于智能化弱电系统的设计、施工与维护，为企业提供从方案咨询到工程交付的全链条服务，助力建筑智能化升级。
          </p>
          <div class="flex flex-wrap gap-4">
            <NuxtLink to="/contact" class="btn-primary">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              免费咨询方案
            </NuxtLink>
            <NuxtLink to="/cases" class="btn-outline">
              查看项目案例
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-brand-mid border-y border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="text-center"
          >
            <div
              class="text-4xl font-bold text-brand-blue mb-2"
            >
              {{ stat.value }}
            </div>
            <div class="text-brand-muted text-sm">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Overview -->
    <section class="py-20 bg-grid">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <div class="tag-blue inline-block mb-4">核心业务</div>
          <h2 class="section-title">专业服务体系</h2>
          <div class="divider-blue mx-auto"></div>
          <p class="section-subtitle mt-4 max-w-xl mx-auto">
            从系统规划设计到工程施工，再到长期运维保障，提供智能化弱电系统全生命周期服务
          </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="svc in services"
            :key="svc.title"
            class="card-glass p-8 group"
          >
            <div
              class="w-14 h-14 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue/20 transition-colors"
              v-html="svc.icon"
            />
            <h3 class="text-brand-light font-bold text-xl mb-3">{{ svc.title }}</h3>
            <p class="text-brand-muted text-sm leading-relaxed mb-6">{{ svc.desc }}</p>
            <NuxtLink
              :to="svc.to"
              class="text-brand-blue text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              了解更多
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Case Preview -->
    <section class="py-20 bg-brand-mid">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between mb-14 gap-4">
          <div>
            <div class="tag-blue mb-4">成功案例</div>
            <h2 class="section-title">精选项目案例</h2>
            <div class="divider-blue"></div>
          </div>
          <NuxtLink to="/cases" class="btn-outline flex-shrink-0">
            查看全部案例
          </NuxtLink>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <NuxtLink
            v-for="c in cases"
            :key="c.title"
            :to="c.to"
            class="group card-glass overflow-hidden"
          >
            <div class="relative h-52 overflow-hidden">
              <img
                :src="c.img"
                :alt="c.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
              <div class="absolute bottom-4 left-4">
                <span class="tag-blue text-xs">{{ c.tag }}</span>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-brand-light font-semibold group-hover:text-brand-blue transition-colors">
                {{ c.title }}
              </h3>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-grid">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          class="relative rounded-2xl bg-brand-navy border border-brand-blue/25 p-12 text-center"
        >
          <div class="relative">
            <h2 class="text-3xl md:text-4xl font-bold text-brand-light mb-4">
              让我们为您量身定制智能化方案
            </h2>
            <p class="text-brand-muted text-lg mb-8 max-w-2xl mx-auto">
              无论是新建项目还是老旧系统改造，我们提供专业咨询与解决方案，欢迎联系我们的技术团队。
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <NuxtLink to="/contact" class="btn-primary">
                立即获取方案
              </NuxtLink>
              <a href="tel:02112345678" class="btn-outline">
                021-12345678
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
