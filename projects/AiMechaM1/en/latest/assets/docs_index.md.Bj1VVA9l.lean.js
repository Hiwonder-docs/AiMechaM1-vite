import { _ as _export_sfc, C as resolveComponent, o as openBlock, c as createElementBlock, j as createBaseVNode, a as createTextVNode, E as createVNode } from "./chunks/framework.D9EJxJTQ.js";
const __pageData = JSON.parse('{"title":"AiMecha M1","description":"","frontmatter":{},"headers":[],"relativePath":"docs/index.md","filePath":"docs/index.md"}');
const _sfc_main = { name: "docs/index.md" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_KitVersionGuide = resolveComponent("KitVersionGuide");
  return openBlock(), createElementBlock("div", null, [
    _cache[0] || (_cache[0] = createBaseVNode("h1", {
      id: "aimecha-m1",
      tabindex: "-1"
    }, [
      createTextVNode("AiMecha M1 "),
      createBaseVNode("a", {
        class: "header-anchor",
        href: "#aimecha-m1",
        "aria-label": 'Permalink to "AiMecha M1"'
      }, "​")
    ], -1)),
    _cache[1] || (_cache[1] = createBaseVNode("p", null, "Explore the AiMecha M1 Advanced Kit with WonderLab programming, Mecanum-wheel motion control, AI vision, and 32 hands-on lessons.", -1)),
    createVNode(_component_KitVersionGuide)
  ]);
}
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);
export {
  __pageData,
  index as default
};
