import { defineComponent, reactive, ref, createVNode, resolveDynamicComponent, withCtx, toDisplayString, unref, useSSRContext } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrRenderVNode, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/server-renderer/index.mjs';
import { u as useHead } from './v3-DeTcyRhC.mjs';
import { _ as _export_sfc } from './server.mjs';
import '../_/renderer.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/h3/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ufo/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/destr/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/hookable/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ofetch/dist/node.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u8054\u7CFB\u6211\u4EEC",
      meta: [
        {
          name: "description",
          content: "\u8054\u7CFB\u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8\uFF0C\u7535\u8BDD\uFF1A021-12345678\uFF0C\u90AE\u7BB1\uFF1Ainfo@yuegong.com\uFF0C\u5730\u5740\uFF1A\u4E0A\u6D77\u6F15\u6CB3\u6CFE\u5F00\u53D1\u533A\u677E\u6C5F\u9AD8\u79D1\u6280\u56ED\u533A\u3002"
        }
      ]
    });
    const form = reactive({
      name: "",
      company: "",
      phone: "",
      email: "",
      message: ""
    });
    const submitted = ref(false);
    const submitting = ref(false);
    const contactInfo = [
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>`,
        title: "\u8054\u7CFB\u7535\u8BDD",
        value: "021-12345678",
        link: "tel:02112345678",
        desc: "\u5468\u4E00\u81F3\u5468\u4E94 9:00-18:00"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`,
        title: "\u7535\u5B50\u90AE\u4EF6",
        value: "info@yuegong.com",
        link: "mailto:info@yuegong.com",
        desc: "24\u5C0F\u65F6\u5185\u56DE\u590D"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
        title: "\u516C\u53F8\u5730\u5740",
        value: "\u4E0A\u6D77\u6F15\u6CB3\u6CFE\u5F00\u53D1\u533A\u677E\u6C5F\u9AD8\u79D1\u6280\u56ED\u533A",
        link: null,
        desc: "\u6B22\u8FCE\u9884\u7EA6\u4E0A\u95E8\u62DC\u8BBF"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-5e81d8c3><section class="relative py-24 bg-grid overflow-hidden" data-v-5e81d8c3><div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark" data-v-5e81d8c3></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-v-5e81d8c3><div class="tag-blue inline-block mb-4" data-v-5e81d8c3>\u8054\u7CFB\u6211\u4EEC</div><h1 class="section-title text-4xl md:text-5xl mb-4" data-v-5e81d8c3>\u8054\u7CFB\u65B9\u5F0F</h1><div class="divider-blue mx-auto mb-6" data-v-5e81d8c3></div><p class="section-subtitle max-w-2xl mx-auto" data-v-5e81d8c3> \u65E0\u8BBA\u60A8\u6709\u9879\u76EE\u54A8\u8BE2\u8FD8\u662F\u5408\u4F5C\u610F\u5411\uFF0C\u6211\u4EEC\u968F\u65F6\u51C6\u5907\u4E3A\u60A8\u63D0\u4F9B\u4E13\u4E1A\u652F\u6301 </p></div></section><section class="py-16 bg-brand-mid border-y border-white/10" data-v-5e81d8c3><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-v-5e81d8c3><div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-v-5e81d8c3><!--[-->`);
      ssrRenderList(contactInfo, (item) => {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.link ? "a" : "div"), {
          key: item.title,
          href: item.link || void 0,
          class: [
            "card-glass p-6 text-center group",
            item.link ? "hover:border-brand-blue/60 cursor-pointer" : ""
          ]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a;
            if (_push2) {
              _push2(`<div class="w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mx-auto mb-4 group-hover:bg-brand-blue/20 transition-colors" data-v-5e81d8c3${_scopeId}>${(_a = item.icon) != null ? _a : ""}</div><h3 class="text-brand-muted text-sm mb-2" data-v-5e81d8c3${_scopeId}>${ssrInterpolate(item.title)}</h3><p class="text-brand-light font-semibold mb-1" data-v-5e81d8c3${_scopeId}>${ssrInterpolate(item.value)}</p><p class="text-brand-muted text-xs" data-v-5e81d8c3${_scopeId}>${ssrInterpolate(item.desc)}</p>`);
            } else {
              return [
                createVNode("div", {
                  class: "w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mx-auto mb-4 group-hover:bg-brand-blue/20 transition-colors",
                  innerHTML: item.icon
                }, null, 8, ["innerHTML"]),
                createVNode("h3", { class: "text-brand-muted text-sm mb-2" }, toDisplayString(item.title), 1),
                createVNode("p", { class: "text-brand-light font-semibold mb-1" }, toDisplayString(item.value), 1),
                createVNode("p", { class: "text-brand-muted text-xs" }, toDisplayString(item.desc), 1)
              ];
            }
          }),
          _: 2
        }), _parent);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-grid" data-v-5e81d8c3><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-v-5e81d8c3><div class="grid grid-cols-1 lg:grid-cols-2 gap-12" data-v-5e81d8c3><div class="card-glass p-8 md:p-10" data-v-5e81d8c3><h2 class="section-title text-2xl mb-2" data-v-5e81d8c3>\u53D1\u9001\u54A8\u8BE2\u4FE1\u606F</h2><p class="text-brand-muted text-sm mb-8" data-v-5e81d8c3>\u586B\u5199\u4E0B\u65B9\u8868\u5355\uFF0C\u6211\u4EEC\u7684\u6280\u672F\u987E\u95EE\u4F1A\u57281\u4E2A\u5DE5\u4F5C\u65E5\u5185\u8054\u7CFB\u60A8\u3002</p>`);
      if (unref(submitted)) {
        _push(`<div class="text-center py-12" data-v-5e81d8c3><div class="w-16 h-16 rounded-full bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center mx-auto mb-4" data-v-5e81d8c3><svg class="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-5e81d8c3><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" data-v-5e81d8c3></path></svg></div><h3 class="text-brand-light font-bold text-xl mb-2" data-v-5e81d8c3>\u63D0\u4EA4\u6210\u529F\uFF01</h3><p class="text-brand-muted" data-v-5e81d8c3>\u611F\u8C22\u60A8\u7684\u54A8\u8BE2\uFF0C\u6211\u4EEC\u5C06\u5C3D\u5FEB\u4E0E\u60A8\u8054\u7CFB\u3002</p></div>`);
      } else {
        _push(`<form class="space-y-5" data-v-5e81d8c3><div class="grid grid-cols-1 sm:grid-cols-2 gap-5" data-v-5e81d8c3><div data-v-5e81d8c3><label class="block text-brand-muted text-sm mb-1.5" data-v-5e81d8c3> \u59D3\u540D <span class="text-brand-blue" data-v-5e81d8c3>*</span></label><input${ssrRenderAttr("value", unref(form).name)} type="text" required placeholder="\u60A8\u7684\u59D3\u540D" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors" data-v-5e81d8c3></div><div data-v-5e81d8c3><label class="block text-brand-muted text-sm mb-1.5" data-v-5e81d8c3>\u516C\u53F8\u540D\u79F0</label><input${ssrRenderAttr("value", unref(form).company)} type="text" placeholder="\u60A8\u7684\u516C\u53F8" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors" data-v-5e81d8c3></div></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-5" data-v-5e81d8c3><div data-v-5e81d8c3><label class="block text-brand-muted text-sm mb-1.5" data-v-5e81d8c3> \u8054\u7CFB\u7535\u8BDD <span class="text-brand-blue" data-v-5e81d8c3>*</span></label><input${ssrRenderAttr("value", unref(form).phone)} type="tel" required placeholder="\u60A8\u7684\u624B\u673A\u53F7" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors" data-v-5e81d8c3></div><div data-v-5e81d8c3><label class="block text-brand-muted text-sm mb-1.5" data-v-5e81d8c3>\u7535\u5B50\u90AE\u7BB1</label><input${ssrRenderAttr("value", unref(form).email)} type="email" placeholder="\u60A8\u7684\u90AE\u7BB1" class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors" data-v-5e81d8c3></div></div><div data-v-5e81d8c3><label class="block text-brand-muted text-sm mb-1.5" data-v-5e81d8c3> \u54A8\u8BE2\u5185\u5BB9 <span class="text-brand-blue" data-v-5e81d8c3>*</span></label><textarea rows="4" required placeholder="\u8BF7\u63CF\u8FF0\u60A8\u7684\u9879\u76EE\u9700\u6C42\u6216\u95EE\u9898..." class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-brand-light placeholder-brand-muted/50 text-sm focus:outline-none focus:border-brand-blue/60 transition-colors resize-none" data-v-5e81d8c3>${ssrInterpolate(unref(form).message)}</textarea></div><button type="submit"${ssrIncludeBooleanAttr(unref(submitting)) ? " disabled" : ""} class="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed" data-v-5e81d8c3>`);
        if (unref(submitting)) {
          _push(`<svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" data-v-5e81d8c3><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" data-v-5e81d8c3></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" data-v-5e81d8c3></path></svg>`);
        } else {
          _push(`<!---->`);
        }
        _push(` ${ssrInterpolate(unref(submitting) ? "\u63D0\u4EA4\u4E2D..." : "\u63D0\u4EA4\u54A8\u8BE2")}</button></form>`);
      }
      _push(`</div><div class="flex flex-col gap-6" data-v-5e81d8c3><div class="card-glass overflow-hidden h-64 lg:h-80 relative" data-v-5e81d8c3><img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&amp;q=80" alt="\u4E0A\u6D77\u5730\u56FE" class="w-full h-full object-cover opacity-40" data-v-5e81d8c3><div class="absolute inset-0 flex items-center justify-center" data-v-5e81d8c3><div class="text-center" data-v-5e81d8c3><div class="w-12 h-12 rounded-full bg-brand-blue/20 border border-brand-blue/40 flex items-center justify-center mx-auto mb-3" data-v-5e81d8c3><svg class="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-5e81d8c3><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" data-v-5e81d8c3></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" data-v-5e81d8c3></path></svg></div><p class="text-brand-light font-medium text-sm" data-v-5e81d8c3>\u4E0A\u6D77\u6F15\u6CB3\u6CFE\u5F00\u53D1\u533A\u677E\u6C5F\u9AD8\u79D1\u6280\u56ED\u533A</p><p class="text-brand-muted text-xs mt-1" data-v-5e81d8c3>\u5730\u56FE\u52A0\u8F7D\u4E2D\uFF08\u6B63\u5F0F\u4E0A\u7EBF\u540E\u66FF\u6362\uFF09</p></div></div></div><div class="card-glass p-6" data-v-5e81d8c3><h3 class="text-brand-light font-semibold mb-4 flex items-center gap-2" data-v-5e81d8c3><svg class="w-5 h-5 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-5e81d8c3><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" data-v-5e81d8c3></path></svg> \u529E\u516C\u65F6\u95F4 </h3><div class="space-y-2 text-sm" data-v-5e81d8c3><div class="flex justify-between text-brand-muted" data-v-5e81d8c3><span data-v-5e81d8c3>\u5468\u4E00\u81F3\u5468\u4E94</span><span class="text-brand-light" data-v-5e81d8c3>09:00 \u2013 18:00</span></div><div class="flex justify-between text-brand-muted" data-v-5e81d8c3><span data-v-5e81d8c3>\u5468\u516D</span><span class="text-brand-light" data-v-5e81d8c3>09:00 \u2013 12:00</span></div><div class="flex justify-between text-brand-muted" data-v-5e81d8c3><span data-v-5e81d8c3>\u5468\u65E5 / \u6CD5\u5B9A\u8282\u5047\u65E5</span><span data-v-5e81d8c3>\u4F11\u606F</span></div><div class="pt-2 border-t border-white/10 text-brand-blue text-xs" data-v-5e81d8c3> \u7D27\u6025\u6545\u969C\u53EF\u62E8\u6253 021-12345678 \u8F6C\u8FD0\u7EF4\u70ED\u7EBF </div></div></div></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const contact = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5e81d8c3"]]);

export { contact as default };
//# sourceMappingURL=contact-BhQfFDuC.mjs.map
