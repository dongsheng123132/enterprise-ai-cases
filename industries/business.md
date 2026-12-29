# 09 · 企业运营与客户服务 AI 落地案例

![行业专题](../art/business.svg)

## 客服说已经解决，客户还会回来吗？

Intercom 等平台关注问题处理，Box 把资料转成文档。对前者可以追查有没有重复咨询，对后者则要检查文档能否交给下一个岗位继续使用。

**试点建议**　把同一事项的多次请求归在一起，记录接手人还需要追问的内容。

**复盘指标**　重复咨询率 / 交接缺项数

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=companion-fde-delivery&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-business) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 081　Indeed · 解释为什么推荐这份职位

Indeed 在 Invite to Apply 中用模型生成更具体的匹配说明，解释求职者经历与岗位要求之间的关联。

**试点建议**　只用虚构履历，逐句标出说明所依赖的输入。

**如何验收**　是否添加了履历中没有的经历？

[OpenAI 原文 · Indeed uses OpenAI to deliver contextual job matching to millions of job seekers](https://openai.com/index/indeed/)

## 082　Brainlabs · 让营销团队沉淀可复用技能

这家媒体代理公司的营销人员用 Claude Cowork 把日常工作经验整理成可复用的技能。

**试点建议**　让另一组同事照同一技能整理活动简报。

**如何验收**　离开原作者后还有哪些步骤无法完成？

[Anthropic 原文 · How Brainlabs gave 1k+ marketers at its media agency an AI coworker with Claude Cowork and skills](https://claude.com/customers/brainlabs)

## 083　HubSpot · 让市场团队减少重复内容准备

HubSpot 将 Claude 引入内部业务团队，辅助处理市场内容与其他重复工作。

**试点建议**　用一份批准过的活动资料准备多渠道文案。

**如何验收**　每个渠道的版本是否仍符合原始活动条款？

[Anthropic 原文 · HubSpot reclaims time for creativity with Claude](https://claude.com/customers/hubspot)

## 084　Intercom · 把客服问题交给助手先处理

客服平台使用 Claude 支持客户服务产品，跟踪有多少用户问题能够在辅助流程中解决。

**试点建议**　同一客户问题换三种说法，检查解决与转接结果。

**如何验收**　系统判定解决后，用户还会追问同一个问题吗？

[Anthropic 原文 · Intercom provides customer service tech that delivers up to 86% resolution rates with Claude](https://claude.com/customers/intercom)

## 085　Zendesk · 按企业场景配置客服智能体

Zendesk 使用通过 Amazon Bedrock 提供的 Claude 能力构建可定制的智能体，服务不同客户流程。

**试点建议**　让两个队列使用不同的退换货条件处理同一问题。

**如何验收**　回答是否遵循各自配置而没有串用规则？

[Anthropic 原文 · Zendesk built custom agents on Claude and reached 1 million agent executions in 7 weeks](https://claude.com/customers/zendesk)

## 086　Clay · 销售写信前，先整理客户研究

Clay 通过 Claygent 与 Claude 汇集公开资料并准备更有针对性的销售沟通内容。

**试点建议**　用三家企业的公开主页生成研究卡，不实际外发。

**如何验收**　每条个性化描述能否找到公开出处？

[Anthropic 原文 · Clay generates personalized sales outreach at scale with Claude](https://claude.com/customers/clay)

## 087　Copy.ai · 内容生产从单次写作转向流程

Copy.ai 将 Claude 用于营销内容生成，支持团队在成套的业务流程里制作内容。

**试点建议**　将一次产品更新转成文档摘要、公告和销售提纲。

**如何验收**　多个版本之间有没有发布日期冲突？

[Anthropic 原文 · Copy.ai accelerates content creation and reduces costs with Claude](https://claude.com/customers/copy-ai)

## 088　Tidio · 让常见咨询走自助服务

客服产品团队用 Claude 支持自动化服务，处理一部分原本需要人工回复的客户问题。

**试点建议**　先只接入一个产品系列，保留无法回答的记录。

**如何验收**　客户要求人工时有没有清楚的接手路径？

[Anthropic 原文 · Tidio automates customer support at scale with Claude](https://claude.com/customers/tidio)

## 089　Box · 从查找文件走向生成新文档

Box 把 Claude Skills 接入智能体，支持在已有内容基础上创建新文档。

**试点建议**　让普通账号只依据其能访问的文件生成简报。

**如何验收**　输出里会不会出现权限外文件的摘要？

[Anthropic 原文 · Box builds document creation into its AI agent with Claude](https://claude.com/customers/box)

## 090　Moderna · 让跨部门员工查政策和读合同

内部的 Contract Companion 提供合同摘要，Policy Bot 用于回答公司制度相关问题。

**试点建议**　让员工查找被补充协议替换的原条款。

**如何验收**　摘要能否同时保留例外和生效日期？

[OpenAI 原文 · Accelerating the development of life-saving treatments](https://openai.com/index/moderna/)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-business#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
