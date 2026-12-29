# 04 · 保险、资管与财会 AI 落地案例

![行业专题](../art/finance.svg)

## 一笔数字能沿原路查回去吗？

Newfront 要处理不同保险文件的列名和版式，Brex 还要判断费用是否符合企业规定。先固定单据和制度的版本，才知道问题出在读表还是解释。

**试点建议**　用一批脱敏材料逐行复核，另做一批破损、缺页和单位变化的反例。

**复盘指标**　字段一致率 / 例外漏报数

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=marine-docx-structure&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-finance) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 031　Morgan Stanley · 投顾查资料前，先建评测集

财富管理团队将内部知识检索嵌入顾问工作，并在部署前用实际业务问题评估模型表现。

**试点建议**　准备有答案、无答案和无权限的三类问题。

**如何验收**　引用正确与拒答正确能否分别统计？

[OpenAI 原文 · Morgan Stanley uses AI evals to shape the future of financial services](https://openai.com/index/morgan-stanley/)

## 032　AIG · 把承保申请整理成待审材料

商业保险团队用 AIG Assist 处理投保提交材料，帮助承保人员更快查阅和分析其中的信息。

**试点建议**　用历史脱敏材料比对关键信息和附件清单。

**如何验收**　缺少的附件和前后矛盾的字段有没有被标出？

[Anthropic 原文 · Reinventing commercial underwriting](https://claude.com/customers/aig-case-study)

## 033　Armanino · 起草审计资料退回说明

Armanino 用 Claude 起草资料退回说明，解释提交的文件哪里不符合要求，并列出客户需要补交的内容。

**试点建议**　对照一组已退回的脱敏文件，请审计人员核对补交要求。

**如何验收**　说明是否给出了客户能照着执行的下一步？

[Anthropic 原文 · Armanino builds AI-powered accounting tools with Claude](https://claude.com/customers/armanino)

## 034　Alter Domus · 从基金文件中提取运营信息

基金服务团队把催缴通知、分配通知等文档纳入自动处理流程，将需要复核的材料交给人员处理。

**试点建议**　选两套格式不同的历史通知，核对日期及币种。

**如何验收**　哪些非标准版式最容易触发人工接管？

[Anthropic 原文 · Driving Growth in Private Markets with Claude and Amazon Bedrock](https://claude.com/customers/alter-domus)

## 035　Brex · 让费用单据与公司政策对照

Brex 将 AI 用在费用和会计流程中，自动处理部分费用交易并协助核对合规要求。

**试点建议**　用模拟单据测试超标准、重复和缺票三种例外。

**如何验收**　哪些异常会走到人工审批环节？

[Anthropic 原文 · Brex reimagines spend management with Claude in Amazon Bedrock](https://claude.com/customers/brex)

## 036　Intuit · 用日常语言解释报税软件中的信息

TurboTax 在用户流程中提供 AI 辅助解释，帮助用户理解产品内出现的问题和术语。

**试点建议**　只用虚构软件界面，让编辑复核说明是否忠于原文。

**如何验收**　解释有没有超出界面已有的信息范围？

[Anthropic 原文 · Intuit helps millions of customers confidently file taxes with federal tax explainers powered by Claude](https://claude.com/customers/intuit)

## 037　Newfront · 把不同版式的保险 PDF 归到一张表

保险经纪服务商用 AI 从不同格式的历史赔付记录中提取结构化数据，减少人工抄录。

**试点建议**　保留原表页码，复核跨页行和负数。

**如何验收**　哪条赔付金额无法定位到原始单元格？

[Anthropic 原文 · Newfront modernizes insurance experiences with Claude](https://claude.com/customers/newfront)

## 038　Pictet · 让产品经理先交出可运行的原型

团队在内部活动和产品设计中使用 Claude Code，把原本停留在概念层的想法做成可操作原型。

**试点建议**　限用虚构数据，比较交互原型与静态说明的评审反馈。

**如何验收**　哪些需求歧义在写生产代码前就被发现？

[Anthropic 原文 · Pictet turns weeks of work into hours with Claude Code](https://claude.com/customers/pictet)

## 039　Ramp · 从工程师的日常任务评估编码助手

费用管理平台的研发团队对比了不同编码助手，并把 Claude Code 引入日常工程工作。

**试点建议**　选择一批复杂度相近的缺陷，比较从领取到合并的时间。

**如何验收**　扣除返工和等待评审后，交付是否更快？

[Anthropic 原文 · How Ramp’s engineering operates at hyperspeed with Claude Code](https://claude.com/customers/ramp)

## 040　eToro · 移动应用换框架时怎样迁移功能

研发团队在移动应用重建中使用 Claude Code，把现有功能迁移到新的 React Native 技术栈。

**试点建议**　选一个不涉及真实交易的展示页面，平行验证新旧版本。

**如何验收**　旧版交互与边界状态保留了多少？

[Anthropic 原文 · etoro rebuilds its apps, agents, and brand with Claude](https://claude.com/customers/etoro)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-finance#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
