import { defineComponent, useSSRContext } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr } from 'file://D:/MyInfo/SHYG/Code/yuegong-website/node_modules/vue/server-renderer/index.mjs';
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
  __name: "team",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "\u56E2\u961F\u4ECB\u7ECD",
      meta: [
        {
          name: "description",
          content: "\u4E0A\u6D77\u60A6\u5DE5\u6709\u9650\u8D23\u4EFB\u516C\u53F8\u62E5\u670950\u4F59\u540D\u4E13\u4E1A\u6280\u672F\u4EBA\u5458\uFF0C\u6838\u5FC3\u56E2\u961F\u6DF1\u8015\u667A\u80FD\u5316\u5F31\u7535\u884C\u4E1A10\u5E74\u4EE5\u4E0A\uFF0C\u5177\u5907\u4E30\u5BCC\u7684\u9879\u76EE\u7BA1\u7406\u548C\u6280\u672F\u5B9E\u65BD\u7ECF\u9A8C\u3002"
        }
      ]
    });
    const team = [
      {
        name: "\u5F20\u4F1F",
        title: "\u521B\u59CB\u4EBA & \u603B\u7ECF\u7406",
        desc: "\u4ECE\u4E8B\u667A\u80FD\u5316\u5F31\u7535\u884C\u4E1A20\u4F59\u5E74\uFF0C\u66FE\u4E3B\u6301\u591A\u4E2A\u5927\u578B\u5EFA\u7B51\u667A\u80FD\u5316\u9879\u76EE\uFF0C\u5177\u6709\u4E30\u5BCC\u7684\u884C\u4E1A\u7ECF\u9A8C\u4E0E\u8D44\u6E90\u3002",
        avatar: "https://ui-avatars.com/api/?name=\u5F20\u4F1F&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true"
      },
      {
        name: "\u674E\u660E\u534E",
        title: "\u6280\u672F\u603B\u76D1",
        desc: "\u7CBE\u901A\u5F31\u7535\u7CFB\u7EDF\u8BBE\u8BA1\u4E0E\u96C6\u6210\uFF0C\u62E5\u6709\u4E00\u7EA7\u6CE8\u518C\u5EFA\u9020\u5E08\u8D44\u683C\uFF0C\u8D1F\u8D23\u516C\u53F8\u6280\u672F\u6807\u51C6\u5236\u5B9A\u4E0E\u91CD\u5927\u9879\u76EE\u6280\u672F\u628A\u5173\u3002",
        avatar: "https://ui-avatars.com/api/?name=\u674E\u660E\u534E&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true"
      },
      {
        name: "\u738B\u6653\u71D5",
        title: "\u8BBE\u8BA1\u603B\u76D1",
        desc: "10\u5E74\u7CFB\u7EDF\u8BBE\u8BA1\u7ECF\u9A8C\uFF0C\u64C5\u957F\u7EFC\u5408\u5E03\u7EBF\u548C\u667A\u80FD\u5316\u65B9\u6848\u8BBE\u8BA1\uFF0C\u66FE\u53C2\u4E0E\u8BBE\u8BA1\u6570\u5341\u4E2A\u5927\u578B\u5546\u4E1A\u53CA\u5DE5\u4E1A\u9879\u76EE\u3002",
        avatar: "https://ui-avatars.com/api/?name=\u738B\u6653\u71D5&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true"
      },
      {
        name: "\u9648\u5EFA\u56FD",
        title: "\u5DE5\u7A0B\u90E8\u7ECF\u7406",
        desc: "\u5177\u670910\u5E74\u4EE5\u4E0A\u5F31\u7535\u5DE5\u7A0B\u65BD\u5DE5\u7BA1\u7406\u7ECF\u9A8C\uFF0C\u4E3B\u5BFC\u516C\u53F8\u5DE5\u7A0B\u65BD\u5DE5\u89C4\u8303\u5316\uFF0C\u786E\u4FDD\u5DE5\u7A0B\u8D28\u91CF\u4E0E\u5B89\u5168\u751F\u4EA7\u3002",
        avatar: "https://ui-avatars.com/api/?name=\u9648\u5EFA\u56FD&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true"
      },
      {
        name: "\u5218\u82B3",
        title: "\u9500\u552E\u603B\u76D1",
        desc: "\u62E5\u6709\u4E30\u5BCC\u7684B2B\u9500\u552E\u7ECF\u9A8C\uFF0C\u6DF1\u523B\u7406\u89E3\u5BA2\u6237\u9700\u6C42\uFF0C\u8D1F\u8D23\u516C\u53F8\u4E1A\u52A1\u62D3\u5C55\u4E0E\u5BA2\u6237\u5173\u7CFB\u7EF4\u62A4\u3002",
        avatar: "https://ui-avatars.com/api/?name=\u5218\u82B3&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true"
      },
      {
        name: "\u8D75\u78CA",
        title: "\u8FD0\u7EF4\u90E8\u7ECF\u7406",
        desc: "\u4E13\u6CE8\u4E8E\u5F31\u7535\u7CFB\u7EDF\u8FD0\u7EF4\u670D\u52A1\uFF0C\u5EFA\u7ACB\u5B8C\u5584\u7684\u552E\u540E\u670D\u52A1\u4F53\u7CFB\uFF0C\u786E\u4FDD\u5BA2\u6237\u7CFB\u7EDF\u957F\u671F\u7A33\u5B9A\u9AD8\u6548\u8FD0\u884C\u3002",
        avatar: "https://ui-avatars.com/api/?name=\u8D75\u78CA&size=200&background=1C2236&color=C9A84C&font-size=0.4&bold=true"
      }
    ];
    const stats = [
      { label: "\u4E13\u4E1A\u6280\u672F\u4EBA\u5458", value: "50+" },
      { label: "\u6301\u8BC1\u5DE5\u7A0B\u5E08", value: "30+" },
      { label: "\u5E73\u5747\u4ECE\u4E1A\u5E74\u9650", value: "8\u5E74" },
      { label: "\u9AD8\u7EA7\u804C\u79F0\u4EBA\u5458", value: "15+" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative py-24 bg-grid overflow-hidden"><div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="tag-blue inline-block mb-4">\u4E13\u4E1A\u56E2\u961F</div><h1 class="section-title text-4xl md:text-5xl mb-4">\u56E2\u961F\u4ECB\u7ECD</h1><div class="divider-blue mx-auto mb-6"></div><p class="section-subtitle max-w-2xl mx-auto"> 50\u4F59\u540D\u4E13\u4E1A\u6280\u672F\u4EBA\u624D\uFF0C\u6784\u6210\u60A6\u5DE5\u7A33\u56FA\u7684\u6280\u672F\u5E95\u5EA7 </p></div></section><section class="py-16 bg-brand-mid border-y border-white/10"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-2 md:grid-cols-4 gap-8"><!--[-->`);
      ssrRenderList(stats, (s) => {
        _push(`<div class="text-center"><div class="text-4xl font-bold text-brand-blue mb-2">${ssrInterpolate(s.value)}</div><div class="text-brand-muted text-sm">${ssrInterpolate(s.label)}</div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-grid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><div class="tag-blue inline-block mb-4">\u6838\u5FC3\u6210\u5458</div><h2 class="section-title">\u7BA1\u7406\u56E2\u961F</h2><div class="divider-blue mx-auto"></div></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
      ssrRenderList(team, (member) => {
        _push(`<div class="card-glass p-8 group text-center"><div class="relative inline-block mb-6"><img${ssrRenderAttr("src", member.avatar)}${ssrRenderAttr("alt", member.name)} class="w-24 h-24 rounded-full object-cover border-2 border-brand-blue/30 group-hover:border-brand-blue transition-colors"></div><h3 class="text-brand-light font-bold text-lg mb-1">${ssrInterpolate(member.name)}</h3><p class="text-brand-blue text-sm font-medium mb-4">${ssrInterpolate(member.title)}</p><p class="text-brand-muted text-sm leading-relaxed">${ssrInterpolate(member.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="relative rounded-2xl bg-brand-navy border border-brand-blue/25 p-12 text-center"><div class="relative"><h2 class="section-title mb-4">\u52A0\u5165\u6211\u4EEC\u7684\u56E2\u961F</h2><p class="text-brand-muted text-lg mb-8 max-w-2xl mx-auto"> \u6211\u4EEC\u6B63\u5728\u62DB\u52DF\u70ED\u7231\u667A\u80FD\u5316\u6280\u672F\u7684\u4F18\u79C0\u4EBA\u624D\uFF0C\u5171\u540C\u6253\u9020\u884C\u4E1A\u9886\u5148\u7684\u5F31\u7535\u7CFB\u7EDF\u89E3\u51B3\u65B9\u6848\u56E2\u961F\u3002 </p><a href="mailto:hr@yuegong.com" class="btn-primary"> \u53D1\u9001\u7B80\u5386\u81F3 hr@yuegong.com </a></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/team.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=team--Iz8nW7P.mjs.map
