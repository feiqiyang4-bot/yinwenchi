# 引文尺 · 交稿前核对 AI 参考文献，查重复 DOI，导出 Zotero 题录

**DOI 能打开，为什么引用还会错？** 下面两条都能打开同一篇论文，但只有第一条的题名对得上。第二条是故意写错的练习。

```text
LeCun, Bengio & Hinton (2015). Deep learning. Nature. https://doi.org/10.1038/nature14539
The structure of scientific revolutions (2015). 10.1038/nature14539
```

**[打开引文尺](https://feiqiyang4-bot.github.io/yinwenchi/)**，点「填入示例」再点「开始核对」。对照报告前两行的登记题名，再打开[出版方原文](https://doi.org/10.1038/nature14539)复查。也可以[直接试做本周两条新题录](https://feiqiyang4-bot.github.io/yinwenchi/#week)。

## 按你手头的任务选材料

| 我现在要做什么 | 从哪里开始 |
| --- | --- |
| 这周交综述，担心 AI 把题名和 DOI 配错 | [免费核对](https://feiqiyang4-bot.github.io/yinwenchi/)后下载 CSV，按原始行号逐条回查 |
| 两个数据库搜到了同一篇文章 | [核对指南](https://feiqiyang4-bot.github.io/yinwenchi/guide.html)讲解如何复查差异。确认无误后再将去重 RIS 导入 Zotero |
| 明天组会，要把图表和结论讲清楚 | [免费组会工作纸](https://github.com/feiqiyang4-bot/yinwenchi/blob/main/downloads/group-meeting.md)可直接阅读，记录每个结论的原文位置 |

只需要核对题录，上面的免费材料就够用。需要反复跨库检索、逐图精读或准备组会 PPT，可以先看[八个科研 Skill 的选用表](https://feiqiyang4-bot.github.io/yinwenchi/downloads/skill-guide.html)，对照每项任务需要准备的材料和需要复核的结果。选用表含圆圈园自有工具包介绍，未附安装包。

[反馈使用结果和下一步需求](https://github.com/feiqiyang4-bot/yinwenchi/issues/new?template=feedback.yml)只需选两项。GitHub 会公开账号和答案。请勿提交文稿、个人信息或订单。

## 使用范围

- 一次最多 40 条。一个 DOI 只查一次。同一批里的重复行仍在 CSV 中保留。
- 题名在本机比对。浏览器直接向 [Crossref](https://www.crossref.org/) 请求公开 DOI 元数据。查不到、网络错误、题名不同要分别核实，均不能直接判定为虚构。
- RIS 来自去重后的登记题录，请先人工确认再导入。不要把练习或错误 DOI 的记录混入正式文献库。
- 每日一题按北京时间更换。工具不收集引文全文，不提供结论核验或学术诚信鉴定。请勿在公开 Issue 粘贴未发表论文或个人资料。

选题背景见[康奈尔大学 2026 年 12 月 23 日的研究介绍](https://news.cornell.edu/stories/2026/12/ai-sometimes-gives-credit-where-its-not-due-research-citations)。

[圆圈园的其他科研笔记](https://www.xiaohongshu.com/user/profile/68e461ea000000003202867b)

[单文件版与练习材料](https://github.com/feiqiyang4-bot/yinwenchi/releases/latest) · [本周练习原页](practice.md)
