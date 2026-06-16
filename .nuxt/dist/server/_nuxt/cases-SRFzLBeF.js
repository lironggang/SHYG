import { _ as __nuxt_component_0 } from "./nuxt-link-BD1jDU-B.js";
import { defineComponent, ref, computed, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import { u as useHead } from "./v3-DeTcyRhC.js";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ufo/dist/index.mjs";
import "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/hookable/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unctx/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/h3/dist/index.mjs";
import "vue-router";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/radix3/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/defu/dist/defu.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "cases",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "项目案例",
      meta: [
        {
          name: "description",
          content: "上海悦工有限责任公司精选项目案例展示，涵盖综合布线、安防系统、楼宇自控、医疗智能化等多个领域的成功案例。"
        }
      ]
    });
    const cases = [
      {
        title: "漕河泾某大型办公楼综合布线工程",
        category: "综合布线",
        desc: "项目建筑面积约3.2万平方米，共12层，提供完整的结构化综合布线系统设计及施工，满足高密度办公环境下的千兆网络需求。",
        tags: ["综合布线", "数据中心", "光纤传输"],
        img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
        year: "2024"
      },
      {
        title: "某工业园区安防监控系统建设",
        category: "安防系统",
        desc: "涵盖300余路高清摄像头部署、出入口智能道闸、门禁考勤系统，实现园区全域可视化管控，有效提升安全防范等级。",
        tags: ["视频监控", "出入口控制", "报警联动"],
        img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
        year: "2024"
      },
      {
        title: "某三甲医院弱电智能化工程",
        category: "医疗智能化",
        desc: "医院新建综合大楼弱电系统工程，包括综合布线、护士站呼叫、医用对讲、病房探视等系统，满足医疗特殊场景需求。",
        tags: ["医疗弱电", "护士呼叫", "医用对讲"],
        img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
        year: "2023"
      },
      {
        title: "高档写字楼楼宇自控系统",
        category: "楼宇自控",
        desc: "为5栋超高层写字楼部署楼宇自动化控制系统，实现暖通空调、照明、电梯等设备的统一智能管控，节能效果显著。",
        tags: ["BAS系统", "节能控制", "集中管控"],
        img: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=800&q=80",
        year: "2023"
      },
      {
        title: "某高校校园网络基础设施升级",
        category: "网络工程",
        desc: "完成某高校3个校区网络基础设施升级改造，涉及综合布线、无线Wi-Fi覆盖及弱电机房建设，保障万兆骨干网络稳定运行。",
        tags: ["校园网络", "Wi-Fi覆盖", "机房建设"],
        img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
        year: "2022"
      },
      {
        title: "五星级酒店智能化系统工程",
        category: "酒店智能化",
        desc: "为350间客房提供完整的酒店智能化解决方案，包括客房控制系统、背景音乐、门禁管理及综合布线，打造高品质住宿体验。",
        tags: ["客房控制", "背景音乐", "能耗管理"],
        img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
        year: "2022"
      }
    ];
    const categories = ["全部", ...new Set(cases.map((c) => c.category))];
    const activeCategory = ref("全部");
    const filteredCases = computed(
      () => activeCategory.value === "全部" ? cases : cases.filter((c) => c.category === activeCategory.value)
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative py-24 bg-grid overflow-hidden"><div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="tag-blue inline-block mb-4">成功案例</div><h1 class="section-title text-4xl md:text-5xl mb-4">项目案例</h1><div class="divider-blue mx-auto mb-6"></div><p class="section-subtitle max-w-2xl mx-auto"> 500+成功项目经验，跨越商业、工业、医疗、教育等多个领域 </p></div></section><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex flex-wrap gap-2 mb-12 justify-center"><!--[-->`);
      ssrRenderList(categories, (cat) => {
        _push(`<button class="${ssrRenderClass([
          "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
          unref(activeCategory) === cat ? "bg-brand-blue text-brand-dark" : "border border-white/20 text-brand-muted hover:border-brand-blue/50 hover:text-brand-light"
        ])}">${ssrInterpolate(cat)}</button>`);
      });
      _push(`<!--]--></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(unref(filteredCases), (c) => {
        _push(`<div class="card-glass overflow-hidden group"><div class="relative h-52 overflow-hidden"><img${ssrRenderAttr("src", c.img)}${ssrRenderAttr("alt", c.title)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"><div class="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent"></div><div class="absolute top-4 right-4"><span class="text-xs font-medium px-2 py-1 rounded-full bg-brand-dark/80 text-brand-muted border border-white/10">${ssrInterpolate(c.year)}</span></div><div class="absolute bottom-4 left-4"><span class="tag-blue">${ssrInterpolate(c.category)}</span></div></div><div class="p-6"><h3 class="text-brand-light font-bold mb-3 leading-snug group-hover:text-brand-blue transition-colors">${ssrInterpolate(c.title)}</h3><p class="text-brand-muted text-sm leading-relaxed mb-4 line-clamp-3">${ssrInterpolate(c.desc)}</p><div class="flex flex-wrap gap-2"><!--[-->`);
        ssrRenderList(c.tags, (tag) => {
          _push(`<span class="text-xs px-2 py-1 rounded-md bg-white/5 text-brand-muted border border-white/10">${ssrInterpolate(tag)}</span>`);
        });
        _push(`<!--]--></div></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-grid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="section-title mb-4">您的项目将是我们的下一个精品</h2><p class="section-subtitle mb-8">告诉我们您的需求，我们为您量身打造解决方案</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` 立即咨询项目方案 `);
          } else {
            return [
              createTextVNode(" 立即咨询项目方案 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cases.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=cases-SRFzLBeF.js.map
