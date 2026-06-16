import { _ as __nuxt_component_0 } from "./nuxt-link-BD1jDU-B.js";
import { defineComponent, ref, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderSlot } from "vue/server-renderer";
import { u as useRoute, _ as _export_sfc } from "../server.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ufo/dist/index.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/hookable/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unctx/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/h3/dist/index.mjs";
import "vue-router";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/radix3/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/defu/dist/defu.mjs";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const isScrolled = ref(false);
    const mobileOpen = ref(false);
    const navLinks = [
      { label: "首页", to: "/" },
      { label: "公司简介", to: "/about" },
      { label: "业务范围", to: "/services" },
      { label: "项目案例", to: "/cases" },
      { label: "团队介绍", to: "/team" },
      { label: "联系我们", to: "/contact" }
    ];
    watch(() => route.path, () => {
      mobileOpen.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: [
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          unref(isScrolled) ? "bg-brand-dark/95 backdrop-blur-md border-b border-white/10 shadow-lg" : "bg-transparent"
        ]
      }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16 md:h-20">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-brand-dark font-bold text-lg transition-opacity group-hover:opacity-90"${_scopeId}> 悦 </div><div class="hidden sm:block"${_scopeId}><div class="text-brand-light font-bold text-base leading-tight"${_scopeId}> 上海悦工有限责任公司 </div><div class="text-brand-muted text-xs"${_scopeId}>智能化弱电系统专家</div></div>`);
          } else {
            return [
              createVNode("div", { class: "w-10 h-10 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-brand-dark font-bold text-lg transition-opacity group-hover:opacity-90" }, " 悦 "),
              createVNode("div", { class: "hidden sm:block" }, [
                createVNode("div", { class: "text-brand-light font-bold text-base leading-tight" }, " 上海悦工有限责任公司 "),
                createVNode("div", { class: "text-brand-muted text-xs" }, "智能化弱电系统专家")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden md:flex items-center gap-1"><!--[-->`);
      ssrRenderList(navLinks, (link) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: link.to,
          to: link.to,
          class: [
            "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            unref(route).path === link.to ? "text-brand-blue bg-brand-blue/10" : "text-brand-muted hover:text-brand-light hover:bg-white/5"
          ]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(link.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(link.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "ml-4 btn-primary text-sm px-5 py-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` 立即咨询 `);
          } else {
            return [
              createTextVNode(" 立即咨询 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</nav><button class="md:hidden p-2 rounded-lg text-brand-muted hover:text-brand-light transition-colors">`);
      if (!unref(mobileOpen)) {
        _push(`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>`);
      } else {
        _push(`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`);
      }
      _push(`</button></div>`);
      if (unref(mobileOpen)) {
        _push(`<nav class="md:hidden pb-4 border-t border-white/10 mt-2 pt-4 space-y-1"><!--[-->`);
        ssrRenderList(navLinks, (link) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: link.to,
            to: link.to,
            class: [
              "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
              unref(route).path === link.to ? "text-brand-blue bg-brand-blue/10" : "text-brand-muted hover:text-brand-light hover:bg-white/5"
            ]
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(link.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(link.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const services = [
      "智能系统设计",
      "综合布线工程",
      "安防监控系统",
      "楼宇自控系统",
      "消防报警系统",
      "工程施工维护"
    ];
    const links = [
      { label: "公司简介", to: "/about" },
      { label: "业务范围", to: "/services" },
      { label: "项目案例", to: "/cases" },
      { label: "团队介绍", to: "/team" },
      { label: "联系我们", to: "/contact" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-brand-mid border-t border-white/10 mt-20" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div class="grid grid-cols-1 md:grid-cols-4 gap-12"><div class="md:col-span-1"><div class="flex items-center gap-3 mb-4"><div class="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center text-white font-bold text-lg"> 悦 </div><div><div class="text-brand-light font-bold text-sm">上海悦工有限责任公司</div><div class="text-brand-muted text-xs">智能化弱电系统专家</div></div></div><p class="text-brand-muted text-sm leading-relaxed"> 专注智能化弱电系统领域15年，为企业提供专业的系统设计、施工与维护服务。 </p></div><div><h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider"> 快速导航 </h3><ul class="space-y-2"><!--[-->`);
      ssrRenderList(links, (link) => {
        _push(`<li>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: link.to,
          class: "text-brand-muted text-sm hover:text-brand-blue transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(link.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(link.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div><h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider"> 核心业务 </h3><ul class="space-y-2"><!--[-->`);
      ssrRenderList(services, (svc) => {
        _push(`<li class="text-brand-muted text-sm flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-brand-blue flex-shrink-0"></span> ${ssrInterpolate(svc)}</li>`);
      });
      _push(`<!--]--></ul></div><div><h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider"> 联系我们 </h3><ul class="space-y-3 text-brand-muted text-sm"><li class="flex items-start gap-2"><svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg> 021-12345678 </li><li class="flex items-start gap-2"><svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> info@yuegong.com </li><li class="flex items-start gap-2"><svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> 上海漕河泾开发区松江高科技园区 </li></ul></div></div><div class="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"><p class="text-brand-muted text-sm"> © 2025 上海悦工有限责任公司 版权所有 </p><p class="text-brand-muted/60 text-xs"> 专注智能化弱电系统 · 成立于2010年 </p></div></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AppHeader = _sfc_main$2;
  const _component_AppFooter = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-brand-dark" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
  _push(`<main class="pt-16 md:pt-20">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  _default as default
};
//# sourceMappingURL=default-BQicgsmM.js.map
