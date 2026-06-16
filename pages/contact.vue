<script setup lang="ts">
useHead({
  title: '联系我们',
  meta: [
    {
      name: 'description',
      content:
        '联系上海悦工有限责任公司，电话：021-12345678，邮箱：info@yuegong.com，地址：上海漕河泾开发区松江高科技园区。',
    },
  ],
})

const form = reactive({
  name: '',
  company: '',
  phone: '',
  email: '',
  message: '',
})

const submitted = ref(false)
const submitting = ref(false)

function handleSubmit() {
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    submitted.value = true
  }, 1000)
}

const contactInfo = [
  {
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>`,
    title: '联系电话',
    value: '021-12345678',
    link: 'tel:02112345678',
    desc: '周一至周五 9:00-18:00',
  },
  {
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`,
    title: '电子邮件',
    value: 'info@yuegong.com',
    link: 'mailto:info@yuegong.com',
    desc: '24小时内回复',
  },
  {
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
    title: '公司地址',
    value: '上海漕河泾开发区松江高科技园区',
    link: null,
    desc: '欢迎预约上门拜访',
  },
]
</script>

<template>
  <div>
    <!-- Banner -->
    <section class="relative py-24 bg-grid overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark" />
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="tag-blue inline-block mb-4">联系我们</div>
        <h1 class="section-title text-4xl md:text-5xl mb-4">联系方式</h1>
        <div class="divider-blue mx-auto mb-6"></div>
        <p class="section-subtitle max-w-2xl mx-auto">
          无论您有项目咨询还是合作意向，我们随时准备为您提供专业支持
        </p>
      </div>
    </section>

    <!-- Contact Info Cards -->
    <section class="py-16 bg-brand-mid border-y border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <component
            :is="item.link ? 'a' : 'div'"
            v-for="item in contactInfo"
            :key="item.title"
            :href="item.link || undefined"
            :class="[
              'card-glass p-6 text-center group',
              item.link ? 'hover:border-brand-blue/60 cursor-pointer' : '',
            ]"
          >
            <div
              class="w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mx-auto mb-4 group-hover:bg-brand-blue/20 transition-colors"
              v-html="item.icon"
            />
            <h3 class="text-brand-muted text-sm mb-2">{{ item.title }}</h3>
            <p class="text-brand-light font-semibold mb-1">{{ item.value }}</p>
            <p class="text-brand-muted text-xs">{{ item.desc }}</p>
          </component>
        </div>
      </div>
    </section>

    <!-- Contact Form + Map -->
    <section class="py-20 bg-grid">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">

          <!-- Form -->
          <div class="card-glass p-8 md:p-10">
            <h2 class="section-title text-2xl mb-2">发送咨询信息</h2>
            <p class="text-brand-muted text-sm mb-8">填写下方表单，我们的技术顾问会在1个工作日内联系您。</p>

            <Transition name="fade" mode="out-in">
              <div v-if="submitted" class="text-center py-12">
                <div class="w-16 h-16 rounded-full bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center mx-auto mb-4">
                  <svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 class="text-brand-light font-bold text-xl mb-2">提交成功！</h3>
                <p class="text-brand-muted">感谢您的咨询，我们将尽快与您联系。</p>
              </div>

              <form v-else @submit.prevent="handleSubmit" class="space-y-5">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label class="block text-brand-muted text-sm mb-1.5">
                      姓名 <span class="text-brand-blue">*</span>
                    </label>
                    <input
                      v-model="form.name"
                      type="text"
                      required
                      placeholder="您的姓名"
                      class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label class="block text-brand-muted text-sm mb-1.5">公司名称</label>
                    <input
                      v-model="form.company"
                      type="text"
                      placeholder="您的公司"
                      class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label class="block text-brand-muted text-sm mb-1.5">
                      联系电话 <span class="text-brand-blue">*</span>
                    </label>
                    <input
                      v-model="form.phone"
                      type="tel"
                      required
                      placeholder="您的手机号"
                      class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors"
                    />
                  </div>
                  <div>
                    <label class="block text-brand-muted text-sm mb-1.5">电子邮箱</label>
                    <input
                      v-model="form.email"
                      type="email"
                      placeholder="您的邮箱"
                      class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-brand-muted text-sm mb-1.5">
                    咨询内容 <span class="text-brand-blue">*</span>
                  </label>
                  <textarea
                    v-model="form.message"
                    rows="4"
                    required
                    placeholder="请描述您的项目需求或问题..."
                    class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  :disabled="submitting"
                  class="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <svg v-if="submitting" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {{ submitting ? '提交中...' : '提交咨询' }}
                </button>
              </form>
            </Transition>
          </div>

          <!-- Map Placeholder + Info -->
          <div class="flex flex-col gap-6">
            <!-- Map Placeholder -->
            <div class="card-glass overflow-hidden h-64 lg:h-80 relative">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="上海地图"
                class="w-full h-full object-cover opacity-40"
              />
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                  <div class="w-12 h-12 rounded-full bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center mx-auto mb-3">
                    <svg class="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p class="text-brand-light font-medium text-sm">上海漕河泾开发区松江高科技园区</p>
                  <p class="text-brand-muted text-xs mt-1">地图加载中（正式上线后替换）</p>
                </div>
              </div>
            </div>

            <!-- Business Hours -->
            <div class="card-glass p-6">
              <h3 class="text-brand-light font-semibold mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                办公时间
              </h3>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between text-brand-muted">
                  <span>周一至周五</span>
                  <span class="text-brand-light">09:00 – 18:00</span>
                </div>
                <div class="flex justify-between text-brand-muted">
                  <span>周六</span>
                  <span class="text-brand-light">09:00 – 12:00</span>
                </div>
                <div class="flex justify-between text-brand-muted">
                  <span>周日 / 法定节假日</span>
                  <span>休息</span>
                </div>
                <div class="pt-2 border-t border-white/10 text-brand-blue text-xs">
                  紧急故障可拨打 021-12345678 转运维热线
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
