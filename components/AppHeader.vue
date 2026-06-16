<script setup lang="ts">
const route = useRoute()
const isScrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { label: '首页', to: '/' },
  { label: '公司简介', to: '/about' },
  { label: '业务范围', to: '/services' },
  { label: '项目案例', to: '/cases' },
  { label: '团队介绍', to: '/team' },
  { label: '联系我们', to: '/contact' },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
})

watch(() => route.path, () => {
  mobileOpen.value = false
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-brand-dark/95 backdrop-blur-md border-b border-white/10 shadow-lg'
        : 'bg-transparent',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div
            class="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-brand-dark font-bold text-lg transition-opacity group-hover:opacity-90"
          >
            悦
          </div>
          <div class="hidden sm:block">
            <div class="text-brand-light font-bold text-base leading-tight">
              上海悦工有限责任公司
            </div>
            <div class="text-brand-muted text-xs">智能化弱电系统专家</div>
          </div>
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="[
              'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              route.path === link.to
                ? 'text-brand-blue bg-brand-blue/10'
                : 'text-brand-muted hover:text-brand-light hover:bg-white/5',
            ]"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="ml-4 btn-primary text-sm px-5 py-2"
          >
            立即咨询
          </NuxtLink>
        </nav>

        <!-- Mobile Toggle -->
        <button
          class="md:hidden p-2 rounded-lg text-brand-muted hover:text-brand-light transition-colors"
          @click="mobileOpen = !mobileOpen"
        >
          <svg
            v-if="!mobileOpen"
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg
            v-else
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <nav
          v-if="mobileOpen"
          class="md:hidden pb-4 border-t border-white/10 mt-2 pt-4 space-y-1"
        >
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="[
              'block px-4 py-3 rounded-lg text-sm font-medium transition-colors',
              route.path === link.to
                ? 'text-brand-blue bg-brand-blue/10'
                : 'text-brand-muted hover:text-brand-light hover:bg-white/5',
            ]"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </Transition>
    </div>
  </header>
</template>
