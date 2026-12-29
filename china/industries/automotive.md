# 08 · 汽车与零部件 AI 落地案例

![专题](../art/automotive.svg)

## 从生产到售后，同名部件对应哪个版本？

广汽在制造环节使用视觉模型，东风日产把应答接到车主服务入口。人员跨部门查资料时，车型、年份与版本都是必要条件。

**建议试点**　用相邻两个年款的脱敏样本做盲测，要求每次回答保留依据。　**复盘指标**　版本错配数 / 人工接管率

[贺去病实务手记](https://blog.hequbing.com/post?slug=doc-consistency-147-findings&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=topic-automotive) · [来源说明](../sources.md) · [返回图册](../README.md)

首段为公开资料摘要。试点及验收问题由贺去病拟定。

## CN054 · 广汽集团 · 从生产缺陷查到设备状态

广东案例　/　广东　/　设备与工艺监测

广汽与华为的项目把视觉模型用于生产缺陷识别，还通过预测模型和语言模型监测设备状态。

**试点**　把同批次的缺陷照片和设备日志按工位时间排序。

**验收**　质检异常与设备记录能否用同一时间戳对齐？

[南方+ · 查找「广汽」](https://static.nfnews.com/content/202507/21/c11533736.html?enterColumnId=86)　广汽华为联合AI解决方案入选国际电联全球标杆案例

## CN055 · 斯睿特智能 · 汽车制造中的视觉与决策辅助

广东方案方　/　广州

报道披露斯睿特的 AI 视觉和决策技术已用于汽车冲压、焊接、涂装和总装等工艺。

**试点**　按工艺段分别整理视觉判定与人工处置记录。

**验收**　从一个车型切换到另一车型，要重做多少检查配置？

[南方+ · 查找「斯睿特」](https://static.nfnews.com/content/202603/18/c12255214.html?enterColumnId=28169)　综合算力全市第一！黄埔加速AI赋能千行百业

## CN056 · 星河智联 · 让智能座舱识别多模态交互意图

广东方案方　/　广州

车载方案结合多模态交互与知识增强模型，广州市案例集记录了终端前装量产进展。

**试点**　用脱敏交互片段，核对语音和其他信号冲突时的判断。

**验收**　乘员中途改口时，系统最终保留的是哪条请求？

[广州市工信局 · PDF 第 6 页](https://gxj.gz.gov.cn/attachment/7/7953/7953403/10620000.pdf#page=6)　2025 年广州市“人工智能+”典型案例集 · 智能座舱车载大模型关键技术研发及产业化

## CN061 · 东风日产乘用车公司 · 让语音和文字客服使用同一套资料

广东方案方　/　广州

面向车主的系统结合多模态大模型和智能体，接入语音、文字应答及知识库。

**试点**　以同一车型问题分别提交语音和文字，比较引用手册。

**验收**　同一车款的不同年份，答案是否引用对应手册？

[广州市工信局 · PDF 第 13 页](https://gxj.gz.gov.cn/attachment/7/7953/7953403/10620000.pdf#page=13)　2025 年广州市“人工智能+”典型案例集 · 面向全国车主系统的AI智能客服

## CN082 · 法雷奥深圳工厂 · 生成式 AI 辅助设备排障

广东案例　/　深圳　/　设备与工艺监测

法雷奥深圳工厂在柔性制造中应用多项算法，包含生成式 AI 辅助故障排查。

**试点**　以已结案故障测试检索与建议，让工程师按维修手册复核。

**验收**　以已解决故障回放，哪些建议能由工程师核实？

[世界经济论坛 · 查找「法雷奥」](https://cn.weforum.org/media/global-lighthouse-network-2025-world-economic-forum-recognizes-companies-transforming-manufacturing-through-innovation)　用创新改变生产与制造：世界经济论坛评选出2025年全球灯塔网络新成员

## CN094 · 贵州轮胎 · 让定制轮胎的设计与验证衔接

其他地区　/　贵州

贵阳工厂引入 AI 辅助设计、数据分析和柔性自动化，处理重载轮胎的定制订单。

**试点**　选两个相近规格，逐项回查设计修改与验证记录。

**验收**　每个设计变体对应的验证条件是否保留？

[世界经济论坛 · 查找「贵州轮胎」](https://cn.weforum.org/media/global-lighthouse-network-2025-world-economic-forum-recognizes-companies-transforming-manufacturing-through-innovation)　用创新改变生产与制造：世界经济论坛评选出2025年全球灯塔网络新成员

[讨论试点与报价](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=review-automotive#contact) · [广东制造精选](../guangdong.md)
