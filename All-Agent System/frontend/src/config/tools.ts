export interface Tool {
  name: string;
  url: string;
  visibleFor: Record<string, boolean>;
}

// 默认全员可见配置
const allVisible = {
  魏子政: false,
  何来利: false,
  张春波: false,
};

export const toolsConfig: Tool[] = [
  {
    name: "会议纪要助手",
    url: "http://43.106.31.123:3000/chat/share?shareId=jYvjDfImUzzDnymgOLHG8Aup",
    visibleFor: { 魏子政: true },
  },
  {
    name: "会议纪要助手",
    url: "http://43.106.31.123:3000/chat/share?shareId=iGWmDQxFgYsTUADdnV01WpOv",
    visibleFor: { 张春波: true },
  },
  {
    name: "会议纪要助手",
    url: "http://43.106.31.123:3000/chat/share?shareId=d9TZi1mx3WVHWDdpTHVtmZbt",
    visibleFor: { 何来利: true },
  },
  {
    name: "电商售前客服助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "电商售前客服助手",
    url: "",
    visibleFor: { 张春波: true },
  },
  {
    name: "电商售前客服助手",
    url: "",
    visibleFor: { 何来利: false },
  },
  {
    name: "竞品官网内容分析助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "竞品官网内容分析助手",
    url: "",
    visibleFor: { 张春波: false },
  },
  {
    name: "竞品官网内容分析助手",
    url: "",
    visibleFor: { 何来利: true },
  },
  {
    name: "面试自动排期助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "封面文字提取",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "简历筛选助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "电商售后客服助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "人事咨询助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "合同要素抽取专家",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "员工资料分析大师",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "新员工入职欢迎语生成",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "员工绩效评价文案生成器",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "新员工培养计划小助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "客户之声洞察工具",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "产品营销文案专家",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "微信公众号风格改写助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "销售陪练大师",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "电商客服陪练",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "直销行业每日热点新闻",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "AI金融日报每日推送",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "挖掘行业核心词",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "长文翻译专家",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "长字幕反思翻译机器人",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "团队周报一键生成",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "行业趋势洞察简报",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "Dalle3 绘图",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "科研资料整理",
    url: "",
    visibleFor: { 魏子政: true },
  },
  {
    name: "文档翻译助手",
    url: "",
    visibleFor: { 魏子政: true },
  },
];
