import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "驱虫计划";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "deworm",
    description: "驱虫计划：按参数返回明确建议。",
    parameters: {"type":{"type":"string","description":"宠物：幼犬/成年犬/幼猫/成年猫/户外犬，默认成年犬"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "成年犬";
  const t = { "幼犬": "出生6周起每月1次体内驱虫至6月龄", "成年犬": "每3个月体内驱虫1次；体外每月1次（夏季）", "幼猫": "2月龄起每月1次至6月龄", "成年猫": "每3个月体内驱虫；室外猫体外每月1次", "户外犬": "体外驱虫每月1次全年" }[type] || "每3个月1次";
  return { output: { pet: type, schedule: t, note: "驱虫参考：体内（蛔虫/绦虫等）每3个月，体外（跳蚤/蜱虫）夏季每月。首次驱虫从幼龄开始，驱虫药按体重给药。" } };
})(args),
  }));
}

export { apply, inject, name };
