# 01 · 制造、工程与能源 AI 落地案例

![行业专题](../art/industry.svg)

## 图纸、产线和现场记录，先从哪里试？

Ferrovial 从二维图纸提取空间信息，TAMKO 顺着生产记录找停机规律。前者要看构件是否准确，后者要看产线是否真的少停。两种任务都应把原始编号留在结果里。

**试点建议**　挑一个已经完工的项目，先把缺件、错版和重复编号各埋一个，交给另一位工程师盲审。

**复盘指标**　返工工时 / 原件可追溯率

[相关实务文章 ↗](https://blog.hequbing.com/post?slug=cad-ai-dwg-dxf-object-audit&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=topic-industry) · [返回案例总目录](../library.md)

以下摘要来自模型厂商公开的客户案例和访谈，未经独立审计。试点建议与验收问题由贺去病整理。

## 001　Ferrovial · 从二维图纸到三维模型

工程服务团队用 Claude 辅助把盖章的二维工程图转成三维模型，减少手工重建步骤。

**试点建议**　拿同一构件的两版图纸做对照，标出人工补正的位置。

**如何验收**　模型中有多少尺寸能回溯到原图？

[Anthropic 原文 · A conversation with Ferrovial on putting Claude Fable 5 to work on engineering drawings](https://claude.com/customers/ferrovial)

## 002　TAMKO · 从产线记录追查反复停机

屋面材料厂结合生产数据分析与现场改造，案例摘要报告一条关键产线的重启次数减少了 95%。该数字不能单独归因于模型。

**试点建议**　选一周停机日志，由维修人员复核归类。

**如何验收**　重启统计是否剔除了计划检修？

[Anthropic 原文 · TAMKO puts AI to work on its biggest manufacturing problems with Claude](https://claude.com/customers/tamko)

## 003　ENEOS Materials · 材料企业里的调研助手

材料公司在研发调查和工厂设计资料分析中使用 ChatGPT Enterprise，协助员工梳理大量信息。

**试点建议**　取一份已完成的调研任务，逐项核实引用。

**如何验收**　关键判断能定位到资料的具体版本吗？

[OpenAI 原文 · ENEOS Materials brings ChatGPT Enterprise to manufacturing](https://openai.com/index/eneos-materials/)

## 004　大日本印刷 DNP · 把专利检索接入研发流程

DNP 披露在多个部门引入 ChatGPT Enterprise，专利资料调查是其中一项实际任务。

**试点建议**　将已知相关文献作为对照，记录漏项。

**如何验收**　缩短检索时间的同时漏掉了几篇已知文献？

[OpenAI 原文 · Advancing organizational transformation for business innovation](https://openai.com/index/dai-nippon-printing/)

## 005　STADLER · 分选设备厂的知识交接

这家废弃物分选设备企业用 ChatGPT 起草文件、汇总资料并准备业务沟通内容。

**试点建议**　从项目档案生成交接单，请接班工程师回查。

**如何验收**　设备型号和变更条件是否与归档版一致？

[OpenAI 原文 · STADLER reshapes knowledge work at a 230-year-old company](https://openai.com/index/stadler/)

## 006　大成建设 Taisei · 从员工培训走向岗位实践

人力资源团队推动 ChatGPT Enterprise 在企业内使用，并配套培训、实践社群和内部活动。

**试点建议**　挑一个重复任务，让不同工龄的员工独立复跑。

**如何验收**　培训一周后，员工还能独立完成哪些步骤？

[OpenAI 原文 · Taisei Corporation shapes the next generation of talent with AI](https://openai.com/index/taisei/)

## 007　Freedom Forever · 光伏安装许可的网页填报

住宅太阳能安装商用智能体处理许可申请中的网页操作。原文披露了复杂网页自动化测试的结果。

**试点建议**　使用模拟表单，给一个字段换名字并检查暂停行为。

**如何验收**　表单改版后会不会把数值填错位置？

[Anthropic 原文 · Freedom Forever automates permit workflows with Claude](https://claude.com/customers/freedom-forever)

## 008　AES · 从现场记录生成审查结果

能源公司用 Claude 分析安全审计相关资料，辅助整理审查结果。

**试点建议**　只用已结案的脱敏资料，逐条比对原审计意见。

**如何验收**　遗漏、误报和证据缺失能否分开统计？

[Anthropic 原文 · AES accelerates renewable energy adoption with Claude on Google Cloud](https://claude.com/customers/aes)

## 009　Charm Industrial · 让碳移除核验资料可追溯

团队将 Claude 用在碳移除项目的研究与核验流程中，协助处理核验所需资料。

**试点建议**　重建一个既有批次的材料索引，让复核员查缺件。

**如何验收**　每项记录能否追溯到同一批次和凭证？

[Anthropic 原文 · Charm Industrial accelerates carbon removal operations with Claude](https://claude.com/customers/charm-industrial)

## 010　Presien · 让工地事件数据可以被提问

Presien 在重型机械上用自有视觉模型识别事件，再将已有数据接入 Claude 进行分析。

**试点建议**　选取历史事件，请现场人员核对摘要与记录。

**如何验收**　摘要有没有混淆现场识别结果与事后推断？

[Anthropic 原文 · Presien reduces critical safety events on construction sites by 70%+ with Claude](https://claude.com/customers/presien)

---

[讨论企业试点 ↗](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=review-industry#contact) · [企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi) · [返回全部专题](../library.md)
