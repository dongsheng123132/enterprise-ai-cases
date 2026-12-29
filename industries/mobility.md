# 05 · 出行、配送与通信 AI 落地案例

![行业专题](../art/mobility.svg)

## 订单变了，下一次答复跟得上吗？

Uber 处理用户怎样说出需求，Lyft 要考虑司机所在地的规则，T-Mobile 则要跨系统追踪状态。一个请求在多个环节传递时，时间和地区同样重要。

**试点建议**　拿一次已结束的服务事件，在不同时间点重放。标注每次回复当时能看到的信息。

**复盘指标**　重复来电率 / 状态错用次数

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=companion-fde-delivery&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-mobility) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 041　Uber · 把叫车需求说给应用听

Uber 使用 OpenAI 模型构建司机助手和应用内语音体验，覆盖出行需求表达与问题解答。

**试点建议**　在模拟订单里测试同名上车点、改口和取消。

**如何验收**　有歧义的地点会要求用户确认吗？

[OpenAI 原文 · Uber uses OpenAI to help people earn smarter and book faster](https://openai.com/index/uber/)

## 042　Booking.com · 把旅行意图转成可用的搜索条件

平台把模型与自身数据系统相连，让旅客用自然语言描述偏好，支持住宿发现和服务咨询。

**试点建议**　给出两条强约束和一条偏好，核对返回的住宿信息。

**如何验收**　偏好是否错误覆盖了用户的必要条件？

[OpenAI 原文 · Booking.com and OpenAI personalize travel at scale](https://openai.com/index/booking-com/)

## 043　Grab · 给平台商家一个经营问答入口

Grab 的 Merchant AI Assistant 为商户提供基于经营信息的业务辅助，帮助商家理解店铺情况。

**试点建议**　用一个样板门店的交易明细核对趋势描述。

**如何验收**　促销期与平日数据是否按相同口径比较？

[Anthropic 原文 · Grab scales personalized merchant support across Southeast Asia with Claude](https://claude.com/customers/grab)

## 044　Lyft · 让司机更快找到所需的支持

Lyft 从司机的复杂支持需求入手，用 Claude 辅助处理包括地区差异在内的服务问题。

**试点建议**　为两个地区准备相同问题和不同规则。

**如何验收**　回答是否引用了司机所在地的适用版本？

[Anthropic 原文 · Lyft reduces customer support time by 87% with Claude](https://claude.com/customers/lyft)

## 045　Delivery Hero · 把配送平台的工程任务交给软件智能体

团队建立自动化软件交付智能体，处理部分代码变更和合并请求。

**试点建议**　用历史测试项目复现简单改动，并安排人工审阅。

**如何验收**　哪些类型的变更需要整单退回工程师？

[Anthropic 原文 · How Delivery Hero’s agent merges 100+ pull requests a day with Claude](https://claude.com/customers/delivery-hero)

## 046　DoorDash · 让团队共享可复用的工作流程

DoorDash 技术负责人在访谈中介绍了内部 Flex 平台和团队使用编码智能体的实践。

**试点建议**　将一条脚本化任务交给另一组成员独立执行。

**如何验收**　换人、重启环境后，结果还能重复吗？

[Anthropic 原文 · Office Hours: Building the case for leaders who ship with DoorDash](https://claude.com/customers/doordash-boris-office-hours)

## 047　SK Telecom · 评估通信客服的领域模型

SK Telecom 将面向通信业务的模型与基础模型比较，评估客服回答及通话后处理质量。

**试点建议**　用转网、套餐和账期的匿名问题做盲评。

**如何验收**　低质量回答是否集中在某一类套餐？

[Anthropic 原文 · SK Telecom enhances customer support for millions of Koreans with Claude in Amazon Bedrock](https://claude.com/customers/skt)

## 048　T-Mobile · 跨系统追踪故障线索

工程团队借助 Claude 梳理多个相连系统之间的关系，定位故障并推动功能开发。

**试点建议**　用已解决事件的脱敏时间线检验分析顺序。

**如何验收**　能否区分最早的异常与后续连锁反应？

[Anthropic 原文 · How T-Mobile engineers use Claude to work across the systems behind every tap](https://claude.com/customers/t-mobile)

## 049　TELUS · 把辅助工具带进客服工作环境

TELUS 通过 Fuel iX 等工具为内部员工提供生成式 AI 能力，其中包含客户支持流程。

**试点建议**　先用测试客户记录考察查询权限和摘要质量。

**如何验收**　交班摘要是否只保留下一位坐席需要的信息？

[Anthropic 原文 · TELUS boosts workplace innovation with Claude](https://claude.com/customers/telus)

## 050　Cox Communications · 把客户行为信号汇入同一视图

通信团队在访谈中介绍了 The Cube 项目，将多层客户行为数据与 AI 推断放在一起。

**试点建议**　将行为事实与推断分栏，让坐席回查原始事件。

**如何验收**　模型猜测会不会在转述时被当成客户原话？

[Anthropic 原文 · Cox Communications on scaling Claude across largest privately-held telecom company in US](https://claude.com/customers/cox-communications-qa)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-mobility#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
