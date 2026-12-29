# 10 · 软件与开发工具 AI 落地案例

![行业专题](../art/code.svg)

## 代码交付以后，谁为改动负责？

CircleCI 做验证，CodeRabbit 做审阅，Sentry 把故障带到修复环节。写出代码只占一部分，完整时间还包括等待、验证和返工。

**试点建议**　用已关闭的问题重放一次，从领取任务计时到通过复核。只在测试分支操作。

**复盘指标**　回归通过率 / 每次合并的总工时

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=uking-installation-engineering&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-code) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 091　CircleCI · 在持续集成里安排代码验证

CircleCI 的 Chunk 接收自然语言任务，生成修复，再交给已有流水线验证，输出可供审阅的合并请求。

**试点建议**　用已修正的不稳定测试重放一次修复任务。

**如何验收**　修复是否消除了失败原因，而没有削弱断言？

[Anthropic 原文 · How CircleCI built a code validation agent with Claude](https://claude.com/customers/circleci)

## 092　CodeRabbit · 合并前让智能体先读一遍改动

团队把 Claude 用在自动代码审阅中，为开发者准备与改动相关的审阅意见。

**试点建议**　选取已结案的变更，让维护者标注意见是否有用。

**如何验收**　真正促成修正的意见占多少？

[Anthropic 原文 · CodeRabbit revolutionizes code review with Claude](https://claude.com/customers/coderabbit)

## 093　GitLab · 为开发工作提供上下文相关的代码建议

GitLab 在软件开发能力中接入 Claude，为用户提供代码生成等工作辅助。

**试点建议**　在测试项目里给出存在不同命名约定的两个模块。

**如何验收**　建议是否沿用当前模块的接口和规范？

[Anthropic 原文 · GitLab powers stable, secure software development with Claude](https://claude.com/customers/gitlab)

## 094　Grafana Labs · 从自然语言问题生成监控查询

Grafana 的智能体助手支持生成 PromQL 和 LogQL 查询，让团队更快定位需要查看的监控信息。

**试点建议**　用固定时间段的模拟数据对比人工查询结果。

**如何验收**　生成的查询有没有扩大时间或服务范围？

[Anthropic 原文 · Grafana transforms observability workflows with Claude-powered multi-agent assistant](https://claude.com/customers/grafana)

## 095　JetBrains · 把模型能力嵌进开发工具

JetBrains 通过 Amazon Bedrock 使用 Claude 改善开发工具能力，公开案例包括代码重构表现。

**试点建议**　固定一批重构任务，比对前后的行为测试。

**如何验收**　格式变化以外还出现了哪些行为变化？

[Anthropic 原文 · JetBrains builds developer tools with Claude in Amazon Bedrock](https://claude.com/customers/jetbrains)

## 096　Postman · 把接口说明和测试放在同一个流程

Postman 将 Claude 应用于接口开发工作，连接请求集合、接口规范、测试和客户端代码。

**试点建议**　在模拟接口里删去一个字段，检查测试是否暴露变化。

**如何验收**　生成的断言能发现字段缺失吗？

[Anthropic 原文 · Postman automates the API development lifecycle with Claude for 40 million developers](https://claude.com/customers/postman)

## 097　Replit · 从需求描述做出软件原型

Replit 通过 Google Cloud 使用 Claude，让用户用自然语言驱动软件构建。

**试点建议**　要求做一张带筛选、撤销和导出的模拟库存表。

**如何验收**　新用户能否按任务单完成三个操作？

[Anthropic 原文 · Replit democratizes software development with Claude on Google Cloud](https://claude.com/customers/replit)

## 098　Sentry · 把故障定位和修复建议串起来

Sentry 在 Seer 中用 Claude Managed Agents 推进从发现软件问题到提出代码修复的流程。

**试点建议**　用已修复的历史故障和对应回归用例做对比。

**如何验收**　建议改动是否通过了原故障复现测试？

[Anthropic 原文 · How Sentry built end-to-end bug fixing with Claude Managed Agents](https://claude.com/customers/sentry)

## 099　Tabnine · 把文档理解接到日常编码里

Tabnine 将 Claude 用于开发者问答和代码生成，辅助理解接口文档与日常调试。

**试点建议**　选一份版本变动较大的公开接口说明，验证示例代码。

**如何验收**　生成结果依赖了哪些当前版本没有的参数？

[Anthropic 原文 · Tabnine solves developers’ pain points and enhances productivity with Claude](https://claude.com/customers/tabnine)

## 100　Notion · 用编码助手实现网页语音输入

Notion 的工程团队以网页语音输入功能为例，介绍了小团队如何结合规格说明与 Codex 推进开发。

**试点建议**　对自有原型测试拒绝麦克风、取消及重试。

**如何验收**　用户中断后能否无损回到原编辑状态？

[OpenAI 原文 · What Codex unlocks for Notion](https://openai.com/index/notion/)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-code#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
