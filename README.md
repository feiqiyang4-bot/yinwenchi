# 引文尺

在浏览器里批量核对 DOI 和题名，识别重复项，导出 CSV 与 Zotero RIS。

**[打开引文尺](https://feiqiyang4-bot.github.io/yinwenchi/)** · [本周真实题录练习](practice.md) · [核对指南](https://feiqiyang4-bot.github.io/yinwenchi/guide.html) · [单文件版与练习材料](https://github.com/feiqiyang4-bot/yinwenchi/releases/latest)

把以下两行同时放进输入框，点「开始核对」。两条 DOI 都能解析，但登记题名只与第一条吻合。第二条是故意错配的教学示例。

```text
LeCun et al. (2015). Deep learning. 10.1038/nature14539
The structure of scientific revolutions (2015). 10.1038/nature14539
```

- 一次最多 40 条。一个 DOI 只查一次。同一批里的重复行仍在 CSV 中保留。
- 题名在本机比对。浏览器直接向 [Crossref](https://www.crossref.org/) 请求公开 DOI 元数据。查不到、网络错误、题名不同要分别核实，均不能直接判定为虚构。
- RIS 来自去重后的登记题录，请先人工确认再导入。不要把练习或错误 DOI 的记录混入正式文献库。
- 每日一题按北京时间更换。工具不收集引文全文，不提供结论核验或学术诚信鉴定。请勿在公开 Issue 粘贴未发表论文或个人资料。

选题背景见[康奈尔大学 2026 年 12 月 23 日的研究介绍](https://news.cornell.edu/stories/2026/12/ai-sometimes-gives-credit-where-its-not-due-research-citations)。

[圆圈园的其他科研笔记](https://www.xiaohongshu.com/user/profile/68e461ea000000003202867b)

[提交使用反馈](https://github.com/feiqiyang4-bot/yinwenchi/issues/new?template=feedback.yml)　只选两项即可。GitHub 会公开账号和答案，请勿提交文稿、个人信息或订单。
