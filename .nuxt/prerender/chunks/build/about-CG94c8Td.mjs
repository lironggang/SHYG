import { defineComponent, useSSRContext } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/server-renderer/index.mjs';
import { u as useHead } from './v3-DeTcyRhC.mjs';
import './server.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/h3/dist/index.mjs';
import 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ufo/dist/index.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u516C\u53F8\u7B80\u4ECB",
      meta: [
        {
          name: "description",
          content: "\u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8\u6210\u7ACB\u4E8E2010\u5E74\uFF0C\u4E13\u6CE8\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u9886\u57DF\uFF0C\u62E5\u670950\u4F59\u540D\u4E13\u4E1A\u6280\u672F\u4EBA\u5458\uFF0C\u7D2F\u8BA1\u670D\u52A1200\u4F59\u5BB6\u4F01\u4E1A\u5BA2\u6237\u3002"
        }
      ]
    });
    const milestones = [
      {
        year: "2010",
        title: "\u516C\u53F8\u6210\u7ACB",
        desc: "\u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8\u5728\u4E0A\u6D77\u6F15\u6CB3\u6CFE\u5F00\u53D1\u533A\u6B63\u5F0F\u6210\u7ACB\uFF0C\u4E13\u6CE8\u4E8E\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u9886\u57DF\u3002"
      },
      {
        year: "2013",
        title: "\u8D44\u8D28\u8BA4\u8BC1",
        desc: "\u83B7\u5F97\u7535\u5B50\u4E0E\u667A\u80FD\u5316\u5DE5\u7A0B\u4E13\u4E1A\u627F\u5305\u8D44\u8D28\uFF0C\u901A\u8FC7ISO9001\u8D28\u91CF\u7BA1\u7406\u4F53\u7CFB\u8BA4\u8BC1\u3002"
      },
      {
        year: "2016",
        title: "\u4E1A\u52A1\u62D3\u5C55",
        desc: "\u4E1A\u52A1\u8986\u76D6\u957F\u4E09\u89D2\u5730\u533A\uFF0C\u5B8C\u6210100+\u5927\u578B\u9879\u76EE\uFF0C\u5BA2\u6237\u6DB5\u76D6\u5546\u4E1A\u3001\u5DE5\u4E1A\u3001\u533B\u7597\u7B49\u591A\u4E2A\u9886\u57DF\u3002"
      },
      {
        year: "2019",
        title: "\u6280\u672F\u5347\u7EA7",
        desc: "\u5F15\u5165BIM\u6280\u672F\u4E0E\u667A\u80FD\u8FD0\u7EF4\u5E73\u53F0\uFF0C\u63D0\u4F9B\u66F4\u7CBE\u51C6\u7684\u7CFB\u7EDF\u8BBE\u8BA1\u4E0E\u66F4\u9AD8\u6548\u7684\u8FD0\u7EF4\u670D\u52A1\u3002"
      },
      {
        year: "2022",
        title: "\u89C4\u6A21\u6269\u5927",
        desc: "\u56E2\u961F\u6269\u5145\u81F350\u4F59\u4EBA\uFF0C\u5B8C\u6210300+\u9879\u76EE\uFF0C\u8363\u83B7\u591A\u9879\u884C\u4E1A\u4F18\u8D28\u5DE5\u7A0B\u5956\u9879\u3002"
      },
      {
        year: "2025",
        title: "\u6301\u7EED\u53D1\u5C55",
        desc: "\u7D2F\u8BA1\u670D\u52A1500+\u9879\u76EE\u3001200+\u4F01\u4E1A\u5BA2\u6237\uFF0C\u7EE7\u7EED\u6DF1\u8015\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u4E13\u4E1A\u9886\u57DF\u3002"
      }
    ];
    const values = [
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>`,
        title: "\u4E13\u4E1A\u7CBE\u51C6",
        desc: "\u4E25\u683C\u9075\u5FAA\u884C\u4E1A\u6807\u51C6\uFF0C\u6BCF\u4E2A\u9879\u76EE\u90FD\u7ECF\u8FC7\u7CBE\u7EC6\u5316\u8BBE\u8BA1\u4E0E\u65BD\u5DE5\uFF0C\u786E\u4FDD\u7CFB\u7EDF\u6027\u80FD\u8FBE\u5230\u6700\u4F18\u3002"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
        title: "\u4EE5\u5BA2\u4E3A\u672C",
        desc: "\u6DF1\u5165\u7406\u89E3\u5BA2\u6237\u9700\u6C42\uFF0C\u63D0\u4F9B\u4E2A\u6027\u5316\u89E3\u51B3\u65B9\u6848\uFF0C\u4E0E\u5BA2\u6237\u5EFA\u7ACB\u957F\u671F\u5408\u4F5C\u7684\u6218\u7565\u4F19\u4F34\u5173\u7CFB\u3002"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`,
        title: "\u6301\u7EED\u521B\u65B0",
        desc: "\u7D27\u8DDF\u6280\u672F\u524D\u6CBF\uFF0C\u4E0D\u65AD\u5F15\u5165\u65B0\u6280\u672F\u4E0E\u65B0\u7406\u5FF5\uFF0C\u4E3A\u5BA2\u6237\u63D0\u4F9B\u66F4\u5148\u8FDB\u7684\u667A\u80FD\u5316\u89E3\u51B3\u65B9\u6848\u3002"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>`,
        title: "\u5B89\u5168\u53EF\u9760",
        desc: "\u4E25\u683C\u7684\u8D28\u91CF\u7BA1\u63A7\u4F53\u7CFB\uFF0C\u5B8C\u5584\u7684\u5B89\u5168\u65BD\u5DE5\u89C4\u8303\uFF0C\u786E\u4FDD\u6BCF\u4E00\u4E2A\u5DE5\u7A0B\u9879\u76EE\u7684\u5B89\u5168\u4E0E\u7A33\u5B9A\u3002"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative py-24 bg-grid overflow-hidden"><div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="tag-blue inline-block mb-4">\u5173\u4E8E\u6211\u4EEC</div><h1 class="section-title text-4xl md:text-5xl mb-4">\u516C\u53F8\u7B80\u4ECB</h1><div class="divider-blue mx-auto mb-6"></div><p class="section-subtitle max-w-2xl mx-auto"> \u4E13\u6CE8\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u9886\u57DF\uFF0C\u7528\u4E13\u4E1A\u6280\u672F\u4E3A\u4F01\u4E1A\u521B\u9020\u66F4\u667A\u6167\u7684\u7A7A\u95F4 </p></div></section><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"><div><div class="tag-blue mb-4">\u516C\u53F8\u6982\u51B5</div><h2 class="section-title mb-4">\u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8</h2><div class="divider-blue mb-6"></div><p class="text-brand-muted leading-relaxed mb-4"> \u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8\u6210\u7ACB\u4E8E2010\u5E74\uFF0C\u603B\u90E8\u4F4D\u4E8E\u4E0A\u6D77\u6F15\u6CB3\u6CFE\u5F00\u53D1\u533A\u677E\u6C5F\u9AD8\u79D1\u6280\u56ED\u533A\uFF0C\u662F\u4E00\u5BB6\u4E13\u4E1A\u4ECE\u4E8B\u667A\u80FD\u5316\u5F31\u7535\u7CFB\u7EDF\u8BBE\u8BA1\u3001\u65BD\u5DE5\u4E0E\u7EF4\u62A4\u7684\u9AD8\u79D1\u6280\u4F01\u4E1A\u3002 </p><p class="text-brand-muted leading-relaxed mb-4"> \u516C\u53F8\u62E5\u670950\u4F59\u540D\u4E13\u4E1A\u6280\u672F\u4EBA\u5458\uFF0C\u5177\u5907\u7535\u5B50\u4E0E\u667A\u80FD\u5316\u5DE5\u7A0B\u4E13\u4E1A\u627F\u5305\u8D44\u8D28\uFF0C\u901A\u8FC7ISO9001\u8D28\u91CF\u7BA1\u7406\u4F53\u7CFB\u8BA4\u8BC1\u300215\u5E74\u6765\uFF0C\u6211\u4EEC\u7D2F\u8BA1\u5B8C\u6210500\u4F59\u4E2A\u5927\u4E2D\u578B\u9879\u76EE\uFF0C\u670D\u52A1\u5BA2\u6237\u6DB5\u76D6\u5546\u4E1A\u529E\u516C\u3001\u5DE5\u4E1A\u5236\u9020\u3001\u533B\u7597\u536B\u751F\u3001\u6559\u80B2\u79D1\u7814\u7B49\u591A\u4E2A\u9886\u57DF\u3002 </p><p class="text-brand-muted leading-relaxed"> \u6211\u4EEC\u79C9\u627F&quot;\u4E13\u4E1A\u7CBE\u51C6\u3001\u4EE5\u5BA2\u4E3A\u672C\u3001\u6301\u7EED\u521B\u65B0&quot;\u7684\u7ECF\u8425\u7406\u5FF5\uFF0C\u81F4\u529B\u4E8E\u4E3A\u6BCF\u4E00\u4F4D\u5BA2\u6237\u63D0\u4F9B\u9AD8\u8D28\u91CF\u7684\u667A\u80FD\u5316\u89E3\u51B3\u65B9\u6848\uFF0C\u52A9\u529B\u5EFA\u7B51\u667A\u80FD\u5316\u5347\u7EA7\uFF0C\u5171\u540C\u6784\u5EFA\u66F4\u667A\u6167\u7684\u672A\u6765\u3002 </p></div><div class="grid grid-cols-2 gap-4"><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">2010</div><div class="text-brand-muted text-sm">\u6210\u7ACB\u5E74\u4EFD</div></div><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">50+</div><div class="text-brand-muted text-sm">\u4E13\u4E1A\u56E2\u961F</div></div><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">500+</div><div class="text-brand-muted text-sm">\u5B8C\u6210\u9879\u76EE</div></div><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">200+</div><div class="text-brand-muted text-sm">\u670D\u52A1\u5BA2\u6237</div></div></div></div></div></section><section class="py-20 bg-grid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><div class="tag-blue inline-block mb-4">\u4F01\u4E1A\u6587\u5316</div><h2 class="section-title">\u6838\u5FC3\u4EF7\u503C\u89C2</h2><div class="divider-blue mx-auto"></div></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(values, (v) => {
        var _a;
        _push(`<div class="card-glass p-6 text-center group"><div class="w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mx-auto mb-4 group-hover:bg-brand-blue/20 transition-colors">${(_a = v.icon) != null ? _a : ""}</div><h3 class="text-brand-light font-bold mb-2">${ssrInterpolate(v.title)}</h3><p class="text-brand-muted text-sm leading-relaxed">${ssrInterpolate(v.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><div class="tag-blue inline-block mb-4">\u53D1\u5C55\u5386\u7A0B</div><h2 class="section-title">\u7825\u783A\u524D\u884C\uFF0C\u5171\u521B\u672A\u6765</h2><div class="divider-blue mx-auto"></div></div><div class="relative"><div class="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue/50 to-brand-blue/10"></div><div class="space-y-8"><!--[-->`);
      ssrRenderList(milestones, (item, i) => {
        _push(`<div class="${ssrRenderClass([
          "relative md:grid md:grid-cols-2 md:gap-12 items-center",
          i % 2 === 0 ? "" : ""
        ])}"><div class="${ssrRenderClass(i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12")}"><div class="card-glass p-6 inline-block w-full"><div class="text-brand-blue font-bold text-lg mb-1">${ssrInterpolate(item.year)}</div><h3 class="text-brand-light font-semibold mb-2">${ssrInterpolate(item.title)}</h3><p class="text-brand-muted text-sm">${ssrInterpolate(item.desc)}</p></div></div><div class="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-blue border-2 border-brand-dark items-center justify-center top-1/2 -translate-y-1/2"></div></div>`);
      });
      _push(`<!--]--></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=about-CG94c8Td.mjs.map
