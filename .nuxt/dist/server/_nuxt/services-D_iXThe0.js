import { _ as __nuxt_component_0 } from "./nuxt-link-BD1jDU-B.js";
import { defineComponent, withCtx, createTextVNode, useSSRContext } from "vue";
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
  __name: "services",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "业务范围",
      meta: [
        {
          name: "description",
          content: "上海悦工提供智能化弱电系统设计、施工与运维维护三大核心业务，涵盖综合布线、安防系统、楼宇自控、消防报警等。"
        }
      ]
    });
    const services = [
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" /></svg>`,
        title: "智能系统设计",
        desc: "基于建筑特性与业务需求，提供系统性、前瞻性的智能化弱电系统设计方案，确保系统的先进性、实用性与可扩展性。",
        items: [
          "综合布线系统设计",
          "安防视频监控系统设计",
          "出入口控制系统设计",
          "楼宇自动化控制系统设计",
          "消防报警系统设计",
          "广播背景音乐系统设计",
          "BIM辅助设计",
          "系统集成方案设计"
        ],
        img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>`,
        title: "工程施工",
        desc: "具备专业施工资质，严格按照国家标准规范组织施工，配备专业施工团队，确保工程质量与工期，做到安全文明施工。",
        items: [
          "综合布线及网络工程",
          "安防监控系统施工",
          "门禁及考勤系统安装",
          "楼控系统安装调试",
          "消防系统施工",
          "弱电机房建设",
          "弱电竖井施工",
          "系统联调测试"
        ],
        img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
        title: "运维维护",
        desc: "提供全面的售后运维服务，7×24小时系统监控，快速故障响应，定期预防性维护，保障系统长期稳定运行，降低运营成本。",
        items: [
          "7×24小时故障响应",
          "定期巡检与保养",
          "系统健康状态监控",
          "设备升级与扩容",
          "运维数据报告",
          "应急预案制定",
          "操作培训服务",
          "年度维保合同"
        ],
        img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80"
      }
    ];
    const sectors = [
      { icon: "🏢", name: "商业办公" },
      { icon: "🏭", name: "工业制造" },
      { icon: "🏥", name: "医疗卫生" },
      { icon: "🏫", name: "教育科研" },
      { icon: "🏨", name: "酒店文旅" },
      { icon: "🏗️", name: "市政公共" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative py-24 bg-grid overflow-hidden"><div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="tag-blue inline-block mb-4">服务体系</div><h1 class="section-title text-4xl md:text-5xl mb-4">业务范围</h1><div class="divider-blue mx-auto mb-6"></div><p class="section-subtitle max-w-2xl mx-auto"> 覆盖智能化弱电系统全链条，从设计咨询到工程交付，再到长期运维 </p></div></section><div><!--[-->`);
      ssrRenderList(services, (svc, i) => {
        _push(`<section class="${ssrRenderClass(["py-20", i % 2 === 0 ? "bg-brand-mid" : "bg-grid"])}"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="${ssrRenderClass([
          "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
          i % 2 !== 0 ? "lg:grid-flow-col-dense" : ""
        ])}"><div class="${ssrRenderClass(i % 2 !== 0 ? "lg:col-start-2" : "")}"><div class="w-14 h-14 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mb-6">${svc.icon ?? ""}</div><h2 class="section-title mb-4">${ssrInterpolate(svc.title)}</h2><div class="divider-blue mb-6"></div><p class="text-brand-muted leading-relaxed mb-8">${ssrInterpolate(svc.desc)}</p><div class="grid grid-cols-2 gap-2"><!--[-->`);
        ssrRenderList(svc.items, (item) => {
          _push(`<div class="flex items-center gap-2 text-brand-muted text-sm"><svg class="w-4 h-4 text-brand-blue flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> ${ssrInterpolate(item)}</div>`);
        });
        _push(`<!--]--></div></div><div class="${ssrRenderClass(i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : "")}"><div class="relative rounded-2xl overflow-hidden border border-white/10"><img${ssrRenderAttr("src", svc.img)}${ssrRenderAttr("alt", svc.title)} class="w-full h-72 object-cover"><div class="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent"></div></div></div></div></div></section>`);
      });
      _push(`<!--]--></div><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><div class="tag-blue inline-block mb-4">服务行业</div><h2 class="section-title">覆盖多个行业领域</h2><div class="divider-blue mx-auto"></div></div><div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"><!--[-->`);
      ssrRenderList(sectors, (s) => {
        _push(`<div class="card-glass p-6 text-center group hover:border-brand-blue/60"><div class="text-3xl mb-3">${ssrInterpolate(s.icon)}</div><div class="text-brand-light text-sm font-medium">${ssrInterpolate(s.name)}</div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-grid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 class="section-title mb-4">需要专业的弱电系统解决方案？</h2><p class="section-subtitle mb-8">联系我们，获取免费技术咨询与定制化方案</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` 立即联系我们 `);
          } else {
            return [
              createTextVNode(" 立即联系我们 ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=services-D_iXThe0.js.map
