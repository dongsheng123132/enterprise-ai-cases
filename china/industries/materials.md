# 06 · 材料与冶金 AI 落地案例

![专题](../art/materials.svg)

## 钢板有划痕，瓷砖有纹理，怎么比较检验质量？

佛山瓷砖和浙江钢板都要识别表面异常。单一准确率容易遮住少数缺陷，试点时应先按材质、批次和瑕疵类型拆开看。

**建议试点**　挑出已经过人工复核的历史影像，比较各类漏报并把问题交还给质量负责人。　**复盘指标**　分类型漏报 / 新批次误报

[贺去病实务手记](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=topic-materials) · [来源说明](../sources.md) · [返回图册](../README.md)

首段为公开资料摘要。试点及验收问题由贺去病拟定。

## CN017 · 广东三和控股 · 把需求预测接到选品环节

广东案例　/　中山

黄圃镇项目将智能选品、AI 预测和按消费需求组织生产结合。

**试点**　按历史周次回放选品，只提供当周以前的销售信息。

**验收**　使用同一历史窗口，预测偏差是否优于原有做法？

[中山市工信局 · 典型应用 · 序号 37](https://www.zs.gov.cn/gxj/tzgg/content/post_2577756.html)　中山市“人工智能+”创新清单 · 典型应用类

## CN033 · 新明珠集团 · 瓷砖出线时标出表面缺陷

广东案例　/　佛山　/　外观与装配质检

集团与阿里达摩院合作开发检测系统。瓷砖经过传送带上的检查装置时，屏幕显示表面缺陷。

**试点**　让检验员标注同一花色的正常纹理与真实划痕。

**验收**　复杂花纹和真实划伤的混淆发生在哪些砖型？

[南方+ · 查找「新明珠」](https://static.nfnews.com/content/202503/07/c11056263.html?enterColumnId=41)　佛山制造转型的“新明珠启示”

## CN050 · 宝钢湛江钢铁 · 让转炉过程数据参与质量判断

广东案例　/　湛江　/　设备与工艺监测

工厂用 AI 评级与预测系统分析转炉运行记录，辅助判断炉内温度与铁水成分。

**试点**　只用已封存的炉次数据，对比模型预测与化验记录。

**验收**　预测误差在不同产品批次之间有多大差异？

[南方日报 · 查找「湛江钢铁」](https://epaper.nfnews.com/nfdaily/html/202609/19/content_10181800.html?origin=5)　AI“下车间” 湛江智造加速换挡-广东·地方-2026年09月19日

## CN051 · 中科炼化 · 把历史趋势带回生产预警

广东案例　/　湛江　/　设备与工艺监测

企业将 AI 用在产品参数预测上，并把历史记录与实时监测数据结合，辅助识别异常。

**试点**　按历史时间顺序回放监测日志，标记首次预警时刻。

**验收**　同一异常在回放中首次被识别的时间能否核对？

[南方日报 · 查找「中科炼化」](https://epaper.nfnews.com/nfdaily/html/202609/19/content_10181800.html?origin=5)　AI“下车间” 湛江智造加速换挡-广东·地方-2026年09月19日

## CN087 · 华峰重庆氨纶 · 定制化纤的视觉检测与工艺分析

其他地区　/　重庆

工厂把 AI 视觉检测、虚拟传感和工艺优化用于不同规格氨纶生产。

**试点**　对同一纤维规格的多个批次复核外观判定。

**验收**　按规格拆分后，哪个品种的误检最集中？

[世界经济论坛 · 查找「华峰重庆氨纶」](https://cn.weforum.org/media/global-lighthouse-network-recognizes-23-new-sites-launches-ai-platform-for-industrial-transformation)　全球灯塔网络评选出23个新工厂并发布AI行业智能平台

## CN093 · 北京首钢冷轧薄板 · 多品种汽车板的质量控制

其他地区　/　北京

首钢冷轧工厂在面向汽车制造的多品种生产中引入 AI 应用，改进从生产到交付的精确性。

**试点**　分钢种与厚度复核表面判定和最终检验记录。

**验收**　按钢种和客户标准分别比较，哪一类仍需增加复核？

[世界经济论坛 · 查找「北京首钢」](https://cn.weforum.org/media/global-lighthouse-network-2025-world-economic-forum-recognizes-companies-transforming-manufacturing-through-innovation)　用创新改变生产与制造：世界经济论坛评选出2025年全球灯塔网络新成员

## CN099 · 湘钢 · 识别输送带异常并告警

其他地区　/　湖南

湘钢通过摄像头、专网和工业视觉识别输送带跑偏、异物及撕裂等异常。

**试点**　用留存视频分别回测跑偏、异物和撕裂告警。

**验收**　回放相邻镜头时，同一事件会生成多少条重复记录？

[瞭望 · 查找「湘钢」](https://lw.news.cn/20260428/9cfb556a58224490a5c4da838653b99d/c.html)　AI为湖南制造装上“智慧引擎”

## CN100 · 浙江华赢新材 · 把钢板表面异常分门别类

其他地区　/　浙江

企业借助工业视觉平台在钢板生产过程中识别并分类表面缺陷。

**试点**　让两名检验员独立标注相似表面缺陷，再核对分歧。

**验收**　按缺陷种类拆开统计后，哪个类别最难识别？

[新华网 · 查找「华赢新材」](https://www.news.cn/info/20211209/44f56915ffc74ae784d38168a447601b/c.html)　当华为云AI打开硅钢质检黑箱

[讨论试点与报价](https://blog.hequbing.com/post?slug=ai-business-consulting-process&utm_source=github&utm_medium=referral&utm_campaign=enterprise-ai-cases-cn&utm_content=review-materials#contact) · [广东制造精选](../guangdong.md)
