# 07 · 电池与新能源 AI 落地案例

![专题](../art/energy.svg)

## 质量异常和设备异常，能否对到同一段时间？

惠州企业用 AI 跟踪设备状态，东莞电池组装线核对部件。两类信息的时间基准不一致时，很难确定哪些产品需要复判。

**建议试点**　只读历史工单，比较告警、维护和复检记录，保留每项证据的原始时间。　**复盘指标**　记录对齐率 / 无效告警数

[贺去病实务手记](https://blog.hequbing.com/post?slug=companion-fde-delivery&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=topic-energy) · [来源说明](../sources.md) · [返回图册](../README.md)

首段为公开资料摘要。试点及验收问题由贺去病拟定。

## CN023 · 东莞市新途动力 · 电池组装配时复核极性

广东案例　/　东莞　/　外观与装配质检

产线相机采集锂电池组关键部件的照片，云端模型判断正负极方向等装配特征。

**试点**　离线回放已标注的装配照片，记录端到端判定时长。

**验收**　从拍摄到返回判定的总时间是否满足工位节拍？

[南方+ · 查找「新途动力」](https://static.nfnews.com/content/202506/28/c11451959.html?enterColumnId=80)　东莞市人工智能大模型中心“牵手”超10家企业

## CN028 · 海康智能东莞团队 · 在移动的锂电极片上找异物

广东方案方　/　东莞

东莞团队服务的锂电产线上，AI 视觉系统扫描极片表面裂痕和异物，并上传检测数据。

**试点**　截取不同带速的极片图像，按缺陷长度分组复判。

**验收**　能否沿卷料位置找回同一处异常？

[东莞市科技局 · 查找「极片」](https://dgstb.dg.gov.cn/gkmlpt/content/4/4389/post_4389234.html)　透过东莞创新“三式”，看工业与AI如何深融｜南方观察

## CN042 · 亿纬锂能 · 电池工厂把质量与设备记录联起来

广东案例　/　惠州　/　设备与工艺监测

企业把数字孪生可视化与生产数据分析结合，辅助质量预测和设备预防性保养。

**试点**　把异常批次与设备运行曲线按时间对齐，交工艺员复核。

**验收**　能否把一次质量波动关联到同一时段的设备记录？

[南方+ · 查找「亿纬锂能」](https://static.nfnews.com/content/202607/07/c12599938.html)　惠州加快推进“AI+”，化应用场景为产业前景

## CN059 · 华润三九（蘑菇物联项目） · 把公辅设备放在一起看能耗

广东方案方　/　广东

广东蘑菇物联的项目把工业设备模型用于制药企业公辅设备的协同管理。材料未明确具体厂址。

**试点**　对照历史负荷曲线和能耗账单，检查计量边界。

**验收**　对照能耗时，有没有剔除产量和季节变化？

[广州市工信局 · PDF 第 9 页](https://gxj.gz.gov.cn/attachment/7/7953/7953403/10620000.pdf#page=9)　2025 年广州市“人工智能+”典型案例集 · 华润三九公辅物联群控系统AI大模型应用

## CN086 · 海辰储能重庆工厂 · 在储能电池产线上检查一致性

其他地区　/　重庆

重庆工厂结合生成式 AI、机器学习和设备联网，围绕电芯质量一致性与运营效率开展改造。

**试点**　按电芯批次整理实测分布，复核一致性异常。

**验收**　不同批次的质量分布能否按同一口径复核？

[世界经济论坛 · 查找「海辰储能」](https://cn.weforum.org/media/global-lighthouse-network-recognizes-23-new-sites-launches-ai-platform-for-industrial-transformation)　全球灯塔网络评选出23个新工厂并发布AI行业智能平台

## CN089 · 宁德时代宜宾基地 · 把工厂用能放进碳足迹核算

其他地区　/　四川

宜宾基地将 AI 用于能源管理转型，配合园区光储、工艺和产品端的多项措施。

**试点**　把一个月的能源账单与分项计量数据对账。

**验收**　只看单位合格产品时，节能结论是否还成立？

[世界经济论坛 · 查找「宁德时代」](https://cn.weforum.org/media/global-lighthouse-network-recognizes-23-new-sites-launches-ai-platform-for-industrial-transformation)　全球灯塔网络评选出23个新工厂并发布AI行业智能平台

## CN095 · 通威太阳能眉山工厂 · 把缺陷分析接入光伏电池生产

其他地区　/　四川

眉山基地在工艺优化、设备维护和缺陷分析中分别应用机器学习及生成式 AI 等工具。

**试点**　把同一批光伏电池片的缺陷图与工序记录对齐。

**验收**　不同批次出现相似缺陷时，能否定位到相应维修记录？

[世界经济论坛 · 查找「Tongwei Solar」](https://www.weforum.org/media/global-lighthouse-network-2025-world-economic-forum-recognizes-12-new-sites-driving-holistic-transformation-in-manufacturing)　Global Lighthouse Network 2025: World Economic Forum Recognizes 12 new sites driving holistic transformation in manufacturing

## CN096 · 三一重能韶山工厂 · 大型风电叶片制造与交付

其他地区　/　湖南

韶山基地为解决大尺寸风电叶片生产和运输难题，在工厂项目中组合使用 AI 与智能自动化。

**试点**　按叶片编号重建制造与交付节点，核对延期原因。

**验收**　生产完成时间和实际交付时间之间还剩多少等待？

[世界经济论坛 · 查找「SANY RENEWABLE」](https://www.weforum.org/media/world-economic-forum-recognizes-leading-companies-transforming-global-manufacturing-with-ai-innovation-bcdb574963)　World Economic Forum Recognizes Leading Companies Transforming Global Manufacturing with AI Innovation

[讨论试点与报价](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=review-energy#contact) · [广东制造精选](../guangdong.md)
