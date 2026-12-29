# 企业 AI 落地案例库 · Enterprise AI Cases

**中国卷 100 例 + 国际卷 100 例**　｜　贺去病 AI 咨询 · 深圳

[中国卷图册](china/README.md) · [广东制造精选 30 例](china/guangdong.md) · [国际卷目录](library.md) · [企业试点与报价](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=root#contact)

![中国卷预览](china/preview.png)

## 中国卷 · 从广东工厂的一道工序开始

东莞的电缆焊点怎样复检？佛山的针织厂如何在织造中发现疵点？深圳的船厂怎样把英文技术文件变成报价依据？按行业查阅[电子与光学](china/industries/electronics.md)、[家居与轻工](china/industries/textile.md)、[装备与精密加工](china/industries/machinery.md)等十个专题。

[100 个国内项目](china/library.md) · [33 份公开资料与原文定位](china/sources.md) · [下载中国卷离线工具](https://github.com/dongsheng123132/enterprise-ai-cases/releases/latest/download/enterprise-ai-cases-china.html) · [CSV](china/cases.csv) · [JSON](china/data.json)

## 国际卷

**100 家机构 · 10 个行业 · 100 个独立原文链接**。先看别人把 AI 用在哪一步，再给自己的试点定一道验收题。

[打开完整目录](library.md) · [下载离线工具](https://github.com/dongsheng123132/enterprise-ai-cases/releases/latest/download/enterprise-ai-cases.html) · [CSV 表格](cases.csv) · [企业试点流程与报价](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=readme)

![案例库界面](preview.png)

## 选择专题

点插图或行业标题，可直接阅读十条案例和试点建议。下载 HTML 后用浏览器打开，支持搜索、筛选来源、导出单项试点单和批量清单。无需安装，不调用模型。

| 行业图册 | 研究问题与样本 |
|:---:|:---|
<!-- grid -->

## 先做一次低成本验证

1. 找一条反复出现、手里已有输入和结果的流程。选一组能合法使用的脱敏样本，另留一批没参与调整的样本。
2. 列出一个关键错误和一条停止条件。让另一位同事复跑，记录处理、等待、审校和返工的总用时。
3. 和旧流程比较。把无法兑现的工时、运维费用和人工复核一起放进[企业 AI 回本计算器](https://github.com/dongsheng123132/ai-workflow-roi)。还没选技术路线时可参考[智能体选型指南](https://github.com/dongsheng123132/enterprise-agent-selector)。

[贺去病 AI 咨询 · 深圳](https://blog.hequbing.com/post?slug=companion-fde-delivery&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=fde) 整理。需要一起核对流程时，可先说明任务、当前耗时和最不能出错的一步。[查看合作入口](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=consult#contact)。不要提交客户原件、个人信息或保密文件。

## 国际卷来源与边界

- 2026-12-29 核对。按机构和来源去重，每个行业选 10 家。81 篇来自 [Anthropic 客户故事](https://claude.com/customers)，19 篇来自 [OpenAI 客户故事](https://openai.com/business/customer-stories/)。包括试点、团队内部应用、产品功能和客户访谈。样本偏向两家厂商的客户，不代表各行业使用比例。
- 每条的第一段为原文事实摘要。公开数字沿用发布方口径，未经独立审计。试点和验收问题由维护者提出。没有把这些机构列为维护者客户。插图为原创行业示意，非现场照片。
- 第一版 4 条自有记录和 2 条方法示例移至[总目录附录](library.md)，不计入 100 家。勘误请附原始公开链接、对应条目和须核对的内容。

## English

Explore [100 China cases](china/README.md), including [30 manufacturing examples from Guangdong](china/guangdong.md). The international volume is a Chinese-language field guide to AI adoption at **100 distinct organizations in 10 sectors**. Each entry links to the provider's original story and separates the reported use from an editorial pilot and acceptance question. These accounts are not audited performance benchmarks. Browse the [index](library.md), download [structured records](data.json), or open the standalone HTML release locally.

## Development

Node.js 22+, no dependencies. For the China edition edit china/data.json, china/industries.json and china/page.html. For the international volume edit data.json, industries.json, appendix.json, README.template.md or the source templates and rebuild. The HTML, Markdown, SVG and CSV files are generated.

```sh
node build.js
node --test test.js
```

[MIT](LICENSE) covers the original project materials. Linked third-party publications and trademarks remain with their owners.
