# 企业 AI 落地案例库 · Enterprise AI Cases

**16 条带原文的落地记录与方法，按工作任务选择。** 先看一个失败样本，校对工具报警 147 条，人工只核实了 4 条。能否省下时间，要把检查误报的成本一起算进去。

[浏览全部案例与验收问题](library.md) · [下载浏览器单文件](https://github.com/dongsheng123132/enterprise-ai-cases/releases/latest/download/enterprise-ai-cases.html) · [企业试点与报价](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=readme)

由 [贺去病 AI 咨询 · Hequbing](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=consult#contact)（深圳）维护。保存 HTML 后在浏览器打开，无需注册、安装或 API 密钥。也可以下载仓库直接打开 index.html。

![企业 AI 落地案例库界面](preview.png)

## 怎样选第一条流程

| 你的任务 | 从这里开始 | 先问什么 |
|---|---|---|
| 识图与台账 | [CAD 对象清单](library.md#cad-ai-dwg-dxf-object-audit) | 每个结果能回到图纸吗？ |
| 文档与表格 | [Word 附表](library.md#marine-docx-structure) | 逐行对得上吗？ |
| 内部知识库 | [Stripe 技术资料](library.md#stripe) | 引用支持结论吗？ |
| 客服 | [Klarna 退货](library.md#klarna) | 什么时候必须转人工？ |

下载后输入关键词或筛选业务场景，点「导出试点单」取得试跑步骤、验收问题和负责人记录栏。用脱敏样本比较原流程和试点流程，复核时间也算进去。

4 条自有记录、10 条厂商案例、2 条方法示例已分开标注。厂商案例根据 OpenAI 公开介绍独立摘要，未独立审计。没有客户委托或合作背书的含义。所有试点建议均为本库整理。新增条目请在 data.json 提供来源、可验证的事实和验收问题，勿附客户原始文件。

[估算项目回本时间](https://github.com/dongsheng123132/ai-workflow-roi) · [比较智能体实施方案](https://github.com/dongsheng123132/enterprise-agent-selector)

## English

Search 16 Chinese-language field records, vendor stories and practical guides. Each includes a source, a proposed pilot and an acceptance question. Filter in the offline app or use data.json. Vendor stories are attributed summaries, not independent performance tests.

## Development

Node.js 22+, no dependencies. Run tests and rebuild the standalone browser app after editing sources.

```sh
node --test test.js
node build.js
```

[MIT](LICENSE) applies to this project's original materials. Third-party articles, trademarks and linked projects retain their respective rights.
