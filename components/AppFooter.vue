<script setup lang="ts">
const services = [
  '智能系统设计',
  '综合布线工程',
  '安防监控系统',
  '楼宇自控系统',
  '消防报警系统',
  '工程施工维护',
]

const links = [
  { label: '公司简介', to: '/about' },
  { label: '业务范围', to: '/services' },
  { label: '项目案例', to: '/cases' },
  { label: '团队介绍', to: '/team' },
  { label: '联系我们', to: '/contact' },
]
</script>

<template>
  <footer class="bg-brand-mid border-t border-white/10 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12">
        <!-- Brand -->
        <div class="md:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div
              class="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center text-white font-bold text-lg"
            >
              悦
            </div>
            <div>
              <div class="text-brand-light font-bold text-sm">上海悦工有限责任公司</div>
              <div class="text-brand-muted text-xs">智能化弱电系统专家</div>
            </div>
          </div>
          <p class="text-brand-muted text-sm leading-relaxed">
            专注智能化弱电系统领域15年，为企业提供专业的系统设计、施工与维护服务。
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider">
            快速导航
          </h3>
          <ul class="space-y-2">
            <li v-for="link in links" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-brand-muted text-sm hover:text-brand-blue transition-colors"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider">
            核心业务
          </h3>
          <ul class="space-y-2">
            <li
              v-for="svc in services"
              :key="svc"
              class="text-brand-muted text-sm flex items-center gap-2"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-brand-blue flex-shrink-0"></span>
              {{ svc }}
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider">
            联系我们
          </h3>
          <ul class="space-y-3 text-brand-muted text-sm">
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              021-12345678
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              info@yuegong.com
            </li>
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              上海漕河泾开发区松江高科技园区
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-brand-muted text-sm">
          © 2025 上海悦工有限责任公司 版权所有
        </p>
        <p class="text-brand-muted/60 text-xs">
          专注智能化弱电系统 · 成立于2010年
        </p>
      </div>
    </div>
  </footer>
</template>
