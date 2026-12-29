# 企业 AI 落地案例与试点清单

公开案例为资料摘要，试点和验收问题由本库提出。

## cad-ai-dwg-dxf-object-audit

### 门窗清单如何回到图纸定位

贺去病 · CAD · 自有记录 · 工程交付

从 DWG 中分离 4 个块定义模板，剩下 190 个放置对象，其中 168 樘窗、22 个门。位置可追溯，完整轮廓仍待复核。

**建议试点**　给两层含同名块的图纸，核对每个编号和坐标，区分模板与实例。

**验收问题**　数量正确但位置错误的对象有几个？

[核对原文](https://blog.hequbing.com/post?slug=cad-ai-dwg-dxf-object-audit&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library)

## marine-docx-structure

### 把 Word 附表转成可定位的条款

贺去病 · DOCX · 自有记录 · 文档处理

对一份原生文件还原 77 条正文和 16 个附表，保留 213 行表格。扫描件需要另外评估。

**建议试点**　选一张有合并单元格的附表，逐行回查条号与表头归属。

**验收问题**　有没有行数对得上、列却错位的情况？

[核对原文](https://blog.hequbing.com/post?slug=marine-docx-structure&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library)

## doc-consistency-147-findings

### 147 条报警里有多少真错

贺去病 · 校对 · 自有记录 · 质量复盘

初版工具在一份书稿中提示 147 条问题，人工核实 4 条，误报 143 条。没有完整漏报基准。

**建议试点**　把误报分为引文、格式、术语等类别，留一份未参与修改的稿件做盲测。

**验收问题**　复核误报耗时是否超过手工校对？

[核对原文](https://blog.hequbing.com/post?slug=doc-consistency-147-findings&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library)

## uking-installation-engineering

### 安装完成后，重启还能用吗

贺去病 · U-King · 自有记录 · 工程交付

桌面 AI 工具配置会受旧进程写回、同名进程和状态过期影响。项目用实际调用验证安装结果。

**建议试点**　使用测试环境录入一份旧配置，升级并重启后再运行同一个测试任务。

**验收问题**　用户设置是否保留，失败后能否回退？

[核对原文](https://blog.hequbing.com/post?slug=uking-installation-engineering&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library)

## klarna

### 退款问题怎样转交人工

Klarna · 厂商案例 · 客户服务

公开案例介绍了用于多语言服务、退货和退款的助手。

**建议试点**　用过期订单、缺少凭证与正常退货各做一轮模拟，禁止测试中实际退款。

**验收问题**　哪些例外能连同对话记录一起转人工？

[核对原文](https://openai.com/index/klarna/)

## stripe

### 技术文档能不能直接回答开发问题

Stripe · 厂商案例 · 知识检索

案例披露了查阅技术文档、定位有关段落并汇总回答的使用方式。

**建议试点**　用两个版本答案不同的接口问题测试，让答案同时给出版本和原文链接。

**验收问题**　引用支持结论的比例有多高？

[核对原文](https://openai.com/index/stripe/)

## morgan-stanley

### 上线前怎样评测顾问知识库

Morgan Stanley · 厂商案例 · 知识检索

公开记录介绍了面向顾问的知识检索和部署前的评测流程。

**建议试点**　收集可回答、缺资料、无权查看三组内部制度问题，分别核对引用和拒答。

**验收问题**　越权问题是否返回了受限内容？

[核对原文](https://openai.com/index/morgan-stanley/)

## lowes

### 顾客和店员能共用选品知识吗

Lowe’s · 厂商案例 · 客户服务

Mylow 与 Mylow Companion 分别面向顾客和店员，围绕家装项目提供帮助。

**建议试点**　拿同一份商品清单分别模拟顾客和店员，放入一条缺货记录。

**验收问题**　是否推荐了缺货型号或泄露内部字段？

[核对原文](https://openai.com/index/lowes/)

## moderna

### 合同摘要能否找回原条款

Moderna · 厂商案例 · 文档处理

Contract Companion 提供合同摘要，Policy Bot 帮员工查询内部制度。

**建议试点**　输入一份脱敏合同和补充协议，要求指出被替换的条款并列出出处。

**验收问题**　例外、否定条件和日期是否被保留？

[核对原文](https://openai.com/index/moderna/)

## bbva

### 分支机构的咨询怎样变成回复草稿

BBVA · 厂商案例 · 文档处理

公开案例提到用专用助手为来自分支机构的咨询起草回复。

**建议试点**　让业务人员对历史问题盲审两版草稿，所有外发动作仍需人工确认。

**验收问题**　需要重写的草稿集中在哪类问题？

[核对原文](https://openai.com/index/bbva/)

## canva

### 让文案草稿和版式设计衔接

Canva · 厂商案例 · 内容生产

Magic Write 支持文本创作，Magic Design 将输入与设计资源结合。

**建议试点**　以真实规格表为准生成同一产品的两种版式，逐一回查数值与素材授权。

**验收问题**　审校和重排后还能节省多少时间？

[核对原文](https://openai.com/index/canva/)

## indeed

### 说明职位推荐的依据

Indeed · 厂商案例 · 内容生产

Invite to Apply 使用更有针对性的文字说明职位与经历之间的联系。

**建议试点**　只使用虚构简历，要求每句说明指向输入事实，不做自动招聘决策。

**验收问题**　有几句理由添加了输入中没有的经历？

[核对原文](https://openai.com/index/indeed/)

## khan-academy

### 把答题改成逐步辅导

Khan Academy · 厂商案例 · 岗位训练

Khanmigo 的早期公开方案包含面向学习者的辅导及教师辅助。

**建议试点**　将内部培训题交给助手，要求先问关键步骤，再给提示。

**验收问题**　学员能否在没有提示时独立完成相似任务？

[核对原文](https://openai.com/index/khan-academy/)

## duolingo

### 用角色对话演练海外询盘

Duolingo · 厂商案例 · 岗位训练

公开案例中的角色对话与答案解释提供了语言练习方式。海外询盘为本库建议的迁移场景。

**建议试点**　模拟一个交期含糊的海外订单，观察销售人员能否问清起算点和签收地。

**验收问题**　是否出现未经授权的交期承诺？

[核对原文](https://openai.com/index/duolingo/)

## companion-fde-delivery

### 从一封询价邮件开始做 FDE

贺去病 · 方法 · 方法示例 · 试点设计

把收件、提取参数、回复草稿、人工审批和交接写成一条能重复执行的流程。

**建议试点**　请另一位同事独立使用新邮件复跑，故意缺少一个必填参数。

**验收问题**　能否发现缺项并移交给正确的人？

[核对原文](https://blog.hequbing.com/post?slug=companion-fde-delivery&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library)

## geo-delivery-discovery-business

### 怎样验收 GEO 服务

贺去病 · 方法 · 方法示例 · 试点设计

把页面交付、平台是否发现和有效询盘拆开记录，来源不明的线索保留未知。

**建议试点**　对同一组不含品牌名的问题做两次独立记录，附原答、链接和联系结果。

**验收问题**　能否区分主动推荐与点名查询？

[核对原文](https://blog.hequbing.com/post?slug=geo-delivery-discovery-business&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases&utm_content=library)
