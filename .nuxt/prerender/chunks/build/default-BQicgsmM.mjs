import { _ as __nuxt_component_0 } from './nuxt-link-BD1jDU-B.mjs';
import { mergeProps, defineComponent, ref, watch, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderList, ssrInterpolate } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc, u as useRoute } from './server.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ufo/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/h3/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/destr/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/hookable/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/node-mock-http/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unstorage/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unstorage/drivers/fs.mjs';
import 'file:///D:/MyInfo/SHYG/Code/yuegong-website/node_modules/nuxt/dist/core/runtime/nitro/utils/cache-driver.js';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ohash/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/klona/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/defu/dist/defu.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/scule/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/pathe/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unhead/dist/server.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/devalue/index.js';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unhead/dist/utils.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unhead/dist/plugins.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unctx/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue-router/vue-router.node.mjs';

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const isScrolled = ref(false);
    const mobileOpen = ref(false);
    const navLinks = [
      { label: "\u9996\u9875", to: "/" },
      { label: "\u516C\u53F8\u7B80\u4ECB", to: "/about" },
      { label: "\u4E1A\u52A1\u8303\u56F4", to: "/services" },
      { label: "\u9879\u76EE\u6848\u4F8B", to: "/cases" },
      { label: "\u56E2\u961F\u4ECB\u7ECD", to: "/team" },
      { label: "\u8054\u7CFB\u6211\u4EEC", to: "/contact" }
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
            _push2(`<div class="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-brand-dark font-bold text-lg transition-opacity group-hover:opacity-90"${_scopeId}> \u60A6 </div><div class="hidden sm:block"${_scopeId}><div class="text-brand-light font-bold text-base leading-tight"${_scopeId}> \u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8 </div><div class="text-brand-muted text-xs"${_scopeId}>\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u4E13\u5BB6</div></div>`);
          } else {
            return [
              createVNode("div", { class: "w-10 h-10 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center text-brand-dark font-bold text-lg transition-opacity group-hover:opacity-90" }, " \u60A6 "),
              createVNode("div", { class: "hidden sm:block" }, [
                createVNode("div", { class: "text-brand-light font-bold text-base leading-tight" }, " \u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8 "),
                createVNode("div", { class: "text-brand-muted text-xs" }, "\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u4E13\u5BB6")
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
            _push2(` \u7ACB\u5373\u54A8\u8BE2 `);
          } else {
            return [
              createTextVNode(" \u7ACB\u5373\u54A8\u8BE2 ")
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
      "\u667A\u80FD\u7CFB\u7EDF\u8BBE\u8BA1",
      "\u7EFC\u5408\u5E03\u7EBF\u5DE5\u7A0B",
      "\u5B89\u9632\u76D1\u63A7\u7CFB\u7EDF",
      "\u697C\u5B87\u81EA\u63A7\u7CFB\u7EDF",
      "\u6D88\u9632\u62A5\u8B66\u7CFB\u7EDF",
      "\u5DE5\u7A0B\u65BD\u5DE5\u7EF4\u62A4"
    ];
    const links = [
      { label: "\u516C\u53F8\u7B80\u4ECB", to: "/about" },
      { label: "\u4E1A\u52A1\u8303\u56F4", to: "/services" },
      { label: "\u9879\u76EE\u6848\u4F8B", to: "/cases" },
      { label: "\u56E2\u961F\u4ECB\u7ECD", to: "/team" },
      { label: "\u8054\u7CFB\u6211\u4EEC", to: "/contact" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-brand-mid border-t border-white/10 mt-20" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div class="grid grid-cols-1 md:grid-cols-4 gap-12"><div class="md:col-span-1"><div class="flex items-center gap-3 mb-4"><div class="w-10 h-10 rounded-lg bg-brand-blue flex items-center justify-center text-white font-bold text-lg"> \u60A6 </div><div><div class="text-brand-light font-bold text-sm">\u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8</div><div class="text-brand-muted text-xs">\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u4E13\u5BB6</div></div></div><p class="text-brand-muted text-sm leading-relaxed"> \u4E13\u6CE8\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u9886\u57DF15\u5E74\uFF0C\u4E3A\u4F01\u4E1A\u63D0\u4F9B\u4E13\u4E1A\u7684\u7CFB\u7EDF\u8BBE\u8BA1\u3001\u65BD\u5DE5\u4E0E\u7EF4\u62A4\u670D\u52A1\u3002 </p></div><div><h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider"> \u5FEB\u901F\u5BFC\u822A </h3><ul class="space-y-2"><!--[-->`);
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
      _push(`<!--]--></ul></div><div><h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider"> \u6838\u5FC3\u4E1A\u52A1 </h3><ul class="space-y-2"><!--[-->`);
      ssrRenderList(services, (svc) => {
        _push(`<li class="text-brand-muted text-sm flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-brand-blue flex-shrink-0"></span> ${ssrInterpolate(svc)}</li>`);
      });
      _push(`<!--]--></ul></div><div><h3 class="text-brand-light font-semibold text-sm mb-4 uppercase tracking-wider"> \u8054\u7CFB\u6211\u4EEC </h3><ul class="space-y-3 text-brand-muted text-sm"><li class="flex items-start gap-2"><svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg> 021-12345678 </li><li class="flex items-start gap-2"><svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> info@yuegong.com </li><li class="flex items-start gap-2"><svg class="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> \u4E0A\u6D77\u6F15\u6CB3\u6CFE\u5F00\u53D1\u533A\u677E\u6C5F\u9AD8\u79D1\u6280\u56ED\u533A </li></ul></div></div><div class="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"><p class="text-brand-muted text-sm"> \xA9 2025 \u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8 \u7248\u6743\u6240\u6709 </p><p class="text-brand-muted/60 text-xs"> \u4E13\u6CE8\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF \xB7 \u6210\u7ACB\u4E8E2010\u5E74 </p></div></div></footer>`);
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

export { _default as default };
//# sourceMappingURL=default-BQicgsmM.mjs.map
