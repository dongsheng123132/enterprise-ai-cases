# 02 · 零售与电商 AI 落地案例

![行业专题](../art/retail.svg)

## 同一份商品资料，谁来确认它准确？

Wayfair 先补目录属性，Lowe’s 从顾客的家装需求出发做选品。上游把材料或尺寸写错，下游哪怕回答流畅，也可能推荐错货。

**试点建议**　先固定一组相似型号，分别对照目录、客服答复和门店实物。

**复盘指标**　错配型号数 / 二次求助率

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=companion-fde-delivery&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-retail) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 011　Wayfair · 让商品属性回到正确的分类

家居电商用 OpenAI 模型补充和分类商品属性，并用于供应商支持工单分流。

**试点建议**　选一组容易混淆材质和颜色的 SKU，双人标注。

**如何验收**　补齐后的属性中，有多少能在供应商资料里找到？

[OpenAI 原文 · Wayfair boosts catalog accuracy and support speed with OpenAI](https://openai.com/index/wayfair/)

## 012　Lowe’s · 顾客与店员共用选品知识

Mylow 面向消费者，Mylow Companion 辅助门店员工。两种入口都围绕顾客要完成的家装项目提供帮助。

**试点建议**　分别用顾客和店员身份询问一款缺货商品。

**如何验收**　替代型号与原需求是否相容？

[OpenAI 原文 · Lowe’s answers millions of home improvement questions with OpenAI](https://openai.com/index/lowes/)

## 013　欧莱雅 L’Oréal · 业务人员直接提问看数据

欧莱雅的对话分析应用将自然语言问题转成数据查询和图表，减少为单个问题制作专用看板的需要。

**试点建议**　用相近问法分别查询销售额与净销售额。

**如何验收**　图表能否说明口径、时间和过滤条件？

[Anthropic 原文 · L’Oréal advances conversational analytics with Claude](https://claude.com/customers/loreal)

## 014　Lotte Homeshopping · 让供应商自查质检要求

购物平台用 Moni 助手回答合作伙伴的质量保证问题，帮助供应商查询相关要求。

**试点建议**　同时放入旧版和现行版的包装规范。

**如何验收**　回答会引用已过期的要求吗？

[Anthropic 原文 · Lotte Homeshopping improves QA efficiency and partner satisfaction with Claude and Sendbird](https://claude.com/customers/lotte-homeshopping)

## 015　Cox Automotive · 从线上询车到预约试驾

汽车零售服务商把 Claude 用于经销商与买家之间的沟通，处理咨询并推动预约。

**试点建议**　用虚构车型、到店时间和门店信息生成跟进草稿。

**如何验收**　没有库存或预约依据时会不会擅自承诺？

[Anthropic 原文 · Cox Automotive transforms car sales with Claude in Amazon Bedrock](https://claude.com/customers/cox-automotive)

## 016　Carvana · 把生产告警带回修复流程

二手车平台用 Claude Tag 接收 Slack 中的生产告警，帮助开发团队定位根因并提出修复。

**试点建议**　抽取一组重复告警，由值班工程师核对聚类。

**如何验收**　同一故障的重复告警能否归入同一事件？

[Anthropic 原文 · Carvana turns Slack alerts into production fixes with Claude Tag](https://claude.com/customers/carvana)

## 017　Shopify · 把商家上下文交给店铺助手

Shopify 的 Sidekick 将店铺经营任务和商家上下文连接起来，为商家提供操作辅助。

**试点建议**　只用测试店铺，要求助手解释一次库存变化。

**如何验收**　缺少数据时会明确说出无法判断的部分吗？

[Anthropic 原文 · How Shopify uses Anthropic’s Claude on Google Cloud to supercharge Sidekick](https://claude.com/customers/shopify)

## 018　Advantage Solutions · 把促销活动检查从现场经理手里分出来

零售服务商把 AI 用在门店活动执行的合规检查，减少一线经理逐项手工核对的时间。

**试点建议**　抽样复核一批完整记录和一批缺项记录。

**如何验收**　活动缺项会交回现场人员确认吗？

[Anthropic 原文 · Advantage Solutions gives frontline managers 70,000 hours back with Claude](https://claude.com/customers/advantage-solutions)

## 019　StubHub · 演出临近时处理票务咨询

票务平台用 Claude 辅助处理复杂的票务支持问题，缩短用户等待回复的时间。

**试点建议**　用一笔活动改期的模拟订单测试前后两次咨询。

**如何验收**　后续答复能否沿用最新场次与订单状态？

[Anthropic 原文 · StubHub transforms live event ticketing with Claude](https://claude.com/customers/stubhub)

## 020　Mercado Libre · 在电商内部复用模型能力

Mercado Libre 构建了 Verdi 开发平台，让内部团队在统一入口使用包括 GPT-4o 在内的模型能力。

**试点建议**　让两个业务小组用同一套样本复现一次分类任务。

**如何验收**　换团队后，配置和评测结果还能复现吗？

[OpenAI 原文 · Mercado Libre introduces Verdi, an AI developer platform powered by GPT‑4o](https://openai.com/index/mercado-libre/)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-retail#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
