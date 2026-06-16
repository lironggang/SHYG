import { defineComponent, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import { u as useHead } from "./v3-DeTcyRhC.js";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/@unhead/vue/dist/index.mjs";
import "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/hookable/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/unctx/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/h3/dist/index.mjs";
import "vue-router";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/radix3/dist/index.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/defu/dist/defu.mjs";
import "D:/MyInfo/SHYG/Code/yuegong-website/node_modules/ufo/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "公司简介",
      meta: [
        {
          name: "description",
          content: "上海悦工有限责任公司成立于2010年，专注智能化弱电系统领域，拥有50余名专业技术人员，累计服务200余家企业客户。"
        }
      ]
    });
    const milestones = [
      {
        year: "2010",
        title: "公司成立",
        desc: "上海悦工有限责任公司在上海漕河泾开发区正式成立，专注于智能化弱电系统领域。"
      },
      {
        year: "2013",
        title: "资质认证",
        desc: "获得电子与智能化工程专业承包资质，通过ISO9001质量管理体系认证。"
      },
      {
        year: "2016",
        title: "业务拓展",
        desc: "业务覆盖长三角地区，完成100+大型项目，客户涵盖商业、工业、医疗等多个领域。"
      },
      {
        year: "2019",
        title: "技术升级",
        desc: "引入BIM技术与智能运维平台，提供更精准的系统设计与更高效的运维服务。"
      },
      {
        year: "2022",
        title: "规模扩大",
        desc: "团队扩充至50余人，完成300+项目，荣获多项行业优质工程奖项。"
      },
      {
        year: "2025",
        title: "持续发展",
        desc: "累计服务500+项目、200+企业客户，继续深耕智能化弱电系统专业领域。"
      }
    ];
    const values = [
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>`,
        title: "专业精准",
        desc: "严格遵循行业标准，每个项目都经过精细化设计与施工，确保系统性能达到最优。"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
        title: "以客为本",
        desc: "深入理解客户需求，提供个性化解决方案，与客户建立长期合作的战略伙伴关系。"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`,
        title: "持续创新",
        desc: "紧跟技术前沿，不断引入新技术与新理念，为客户提供更先进的智能化解决方案。"
      },
      {
        icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>`,
        title: "安全可靠",
        desc: "严格的质量管控体系，完善的安全施工规范，确保每一个工程项目的安全与稳定。"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="relative py-24 bg-grid overflow-hidden"><div class="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><div class="tag-blue inline-block mb-4">关于我们</div><h1 class="section-title text-4xl md:text-5xl mb-4">公司简介</h1><div class="divider-blue mx-auto mb-6"></div><p class="section-subtitle max-w-2xl mx-auto"> 专注智能化弱电系统领域，用专业技术为企业创造更智慧的空间 </p></div></section><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"><div><div class="tag-blue mb-4">公司概况</div><h2 class="section-title mb-4">上海悦工有限责任公司</h2><div class="divider-blue mb-6"></div><p class="text-brand-muted leading-relaxed mb-4"> 上海悦工有限责任公司成立于2010年，总部位于上海漕河泾开发区松江高科技园区，是一家专业从事智能化弱电系统设计、施工与维护的高科技企业。 </p><p class="text-brand-muted leading-relaxed mb-4"> 公司拥有50余名专业技术人员，具备电子与智能化工程专业承包资质，通过ISO9001质量管理体系认证。15年来，我们累计完成500余个大中型项目，服务客户涵盖商业办公、工业制造、医疗卫生、教育科研等多个领域。 </p><p class="text-brand-muted leading-relaxed"> 我们秉承&quot;专业精准、以客为本、持续创新&quot;的经营理念，致力于为每一位客户提供高质量的智能化解决方案，助力建筑智能化升级，共同构建更智慧的未来。 </p></div><div class="grid grid-cols-2 gap-4"><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">2010</div><div class="text-brand-muted text-sm">成立年份</div></div><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">50+</div><div class="text-brand-muted text-sm">专业团队</div></div><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">500+</div><div class="text-brand-muted text-sm">完成项目</div></div><div class="card-glass p-6 text-center"><div class="text-3xl font-bold text-brand-blue mb-1">200+</div><div class="text-brand-muted text-sm">服务客户</div></div></div></div></div></section><section class="py-20 bg-grid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><div class="tag-blue inline-block mb-4">企业文化</div><h2 class="section-title">核心价值观</h2><div class="divider-blue mx-auto"></div></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
      ssrRenderList(values, (v) => {
        _push(`<div class="card-glass p-6 text-center group"><div class="w-12 h-12 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue mx-auto mb-4 group-hover:bg-brand-blue/20 transition-colors">${v.icon ?? ""}</div><h3 class="text-brand-light font-bold mb-2">${ssrInterpolate(v.title)}</h3><p class="text-brand-muted text-sm leading-relaxed">${ssrInterpolate(v.desc)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="py-20 bg-brand-mid"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><div class="tag-blue inline-block mb-4">发展历程</div><h2 class="section-title">砥砺前行，共创未来</h2><div class="divider-blue mx-auto"></div></div><div class="relative"><div class="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue/50 to-brand-blue/10"></div><div class="space-y-8"><!--[-->`);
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
export {
  _sfc_main as default
};
//# sourceMappingURL=about-CG94c8Td.js.map
