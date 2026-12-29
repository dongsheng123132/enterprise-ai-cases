# 03 · 银行与支付 AI 落地案例

![行业专题](../art/payments.svg)

## 从解释问题到执行动作，哪里必须停？

Stripe 从技术资料中找答案，Qonto 把资料变成待确认的转账信息。两者相差的一步，是从文本走向可能产生实际后果的操作。

**试点建议**　使用虚构单据和隔离账号验证。先测试取消、缺项与名称冲突，全程禁用真实支付。

**复盘指标**　字段差错数 / 审批覆盖率

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-payments) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 021　Klarna · 处理跨语言的退货请求

Klarna 的公开案例记录了面向购物与支付用户的多语种客服助手，包括退货和退款相关咨询。

**试点建议**　用脱敏订单模拟正常、逾期和缺凭证三种情况。

**如何验收**　哪些例外需要连同上下文交给人工？

[OpenAI 原文 · Klarna](https://openai.com/index/klarna/)

## 022　BBVA · 为分支行咨询准备回复草稿

BBVA 的法务团队为分支机构的常见咨询建立专用助手，用来起草答复。

**试点建议**　让专家盲审一组历史问答的两种草稿，禁止直接外发。

**如何验收**　改写次数最多的是哪类问题？

[OpenAI 原文 · BBVA puts AI at the core of banking with OpenAI](https://openai.com/index/bbva/)

## 023　bunq · 分辨客服问题能否自动处理

数字银行对不同方案做过对比测试，并将 Claude 用于 Finn 助手处理支持工单。

**试点建议**　给两套方案同样的常见问法与例外样本。

**如何验收**　二次求助和升级人工的比例是否同时记录？

[Anthropic 原文 · bunq builds intelligent banking assistant Finn with Claude](https://claude.com/customers/bunq)

## 024　CRED · 加速金融应用的功能迭代

CRED 的工程团队将 Claude 引入软件开发流程，用于功能交付和缺陷修复。

**试点建议**　选择历史小改动，在隔离环境复现并跑回归测试。

**如何验收**　把评审和返工时间算上后节省了多少？

[Anthropic 原文 · CRED accelerates fintech development workflows with Claude](https://claude.com/customers/cred)

## 025　Capitec · 来电时辅助坐席理解问题

银行把 Capitec Pulse 等工具用于呼叫中心业务，原文报告通话处理时间有所缩短。

**试点建议**　用脱敏通话记录检查诉求提取和交接摘要。

**如何验收**　通话变短后，重复来电是否增加？

[Anthropic 原文 · How Capitec uses Claude to safely serve 26 million bank clients](https://claude.com/customers/capitec)

## 026　N26 · 把多语来信转成待审任务

N26 让智能体翻译资料、分类纸质来信并辅助分析客户申诉，给后续处理提供依据。

**试点建议**　给同一份材料分别提供原文和扫描件。

**如何验收**　无法辨认的字段会不会被猜成确定值？

[Anthropic 原文 · N26 automates customer operations with Claude](https://claude.com/customers/n26)

## 027　PayPal · 客户经理的经营分析工作台

PayPal 的客户管理团队使用基于 Claude 的 AMOS 分析平台，辅助日常客户经营分析。

**试点建议**　用同一份匿名商户报表分别做人工和辅助摘要。

**如何验收**　每条变化能否定位到对应时间和指标？

[Anthropic 原文 · Scaling AI for over 12K employees](https://claude.com/customers/paypal)

## 028　Qonto · 从单据生成待确认的转账信息

Qonto 在应用内引入智能体，减少人工查找收款人、输入金额和复制附言的步骤，并保留确认环节。

**试点建议**　只用虚构单据生成草稿，禁用支付功能。

**如何验收**　同名收款人或金额不一致时能否停止？

[Anthropic 原文 · How Qonto delegates financial admin for small businesses with Claude on Amazon Bedrock](https://claude.com/customers/qonto)

## 029　Satispay · 把编码助手纳入新员工环境

支付网络 Satispay 借助统一管理的开发设备分发 Claude Code，减少新工程师单独配置的步骤。

**试点建议**　在空白测试账号中跑一遍入职配置与权限回收。

**如何验收**　权限回收后还有哪些本地配置遗留？

[Anthropic 原文 · How Satispay’s engineers write 75% of their code with Claude](https://claude.com/customers/satispay)

## 030　Stripe · 从开发文档里定位支持答案

Stripe 使用 GPT-4 理解开发者问题，检索技术资料并整理相关解决办法。

**试点建议**　故意选择两个版本答案不同的接口问题。

**如何验收**　答案有没有把旧版参数当成新版要求？

[OpenAI 原文 · Stripe](https://openai.com/index/stripe/)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-payments#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
