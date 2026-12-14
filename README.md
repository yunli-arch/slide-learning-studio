# Slide Learning Studio

一个和你逐页制作 PPT 的中文 Codex 技能。先从你喜欢的页面中学习版式，再用自己的内容试排。每页确认后才继续下一页。

## 安装

下载并解压 [main 分支](https://github.com/yunli-arch/slide-learning-studio/archive/refs/heads/main.zip)，将包含 SKILL.md 的目录改名为 slide-learning-studio，放进 ~/.codex/skills/，重新打开 Codex。

生成对照图和整套缩略图的辅助脚本使用 Node.js 和 sharp。若运行环境没有 sharp，可在技能目录执行 `npm install --no-save --package-lock=false sharp`。没有这些依赖时也可以手动对照页面。

## 开始使用

可以直接说「用内置模板库为这份论文做研究问题页，先给我白底黑字位置稿」。有自己的参考稿时，也可以按下面的方式开始。

```text
$slide-learning-studio
参考案例：附件中的学术报告截图 PDF
待制作原稿：附件中的论文
汇报对象：课题组
请先逐页学习参考稿，按比较、步骤、时间线等逻辑分类。
先做研究问题这一页。给我白底黑字的位置稿，等我确认后，
从库中挑选适合的参考页，选好再生成单页图片。
```

## 怎样处理同一页的不同内容

以一页研究创新为例，左上用分支图说明如何分组比较，右上用短文突出分类变化，下方结合地图说明区域差异。每个小标题下都要让读者看出关键条件或发现。直接比较的项目保留共同的对齐线。

## 文件与隐私

- [SKILL.md](SKILL.md) 包含学习、排版、逐页确认和返修流程。
- [compare.cjs](scripts/compare.cjs) 并排查看当前页、参考模板和位置稿。
- [overview.cjs](scripts/overview.cjs) 生成整套页面的缩略图总览。

随包库在 [assets/模板库](assets/模板库/单页模板索引.md)，安装时请保留整个目录。新材料默认存入当前项目的 `./模板库`。公开案例包含截图 PDF 和已确认样页，未附论文全文。再分发第三方素材前请核实授权。

## 浏览模板与练习

- [63 张版式和 10 组前后对照](assets/模板库/学术汇报截图-261214/学习索引.md) · [截图文字识别参考](assets/模板库/学术汇报截图-261214/截图文字识别参考.md)
- [学习方法](assets/模板库/学习方法.md) · [三点改四点](assets/模板库/模仿练习/Three-to-Four.png) · [可编辑练习](assets/模板库/模仿练习/Three-to-Four.pptx)
- [紫色学术报告预览](assets/模板库/学术报告-紫色/四页预览.png) · [使用说明](assets/模板库/学术报告-紫色/使用说明.md) · [可编辑模板](assets/模板库/学术报告-紫色/Academic-Report-Purple.pptx)
- 已确认样页包括[研究问题](assets/模板库/已确认样页/工业用地-01-研究问题-05B.png)、[创新之处](assets/模板库/已确认样页/工业用地-02-创新之处-逻辑与重点.png)和[五步工作与交付](assets/模板库/已确认样页/科研选题-03-五步工作与交付.png)。

![精选版式](assets/模板库/学术汇报截图-261214/精选示例.jpg)

## 交互教程

下载并解压仓库后，用浏览器打开以下 HTML 文件。GitHub 文件页只展示源码或下载入口。

- [图文组合与图片选择](assets/模板库/图文组合与图片选择.html)
- [形状如何表达逻辑](assets/模板库/形状如何表达逻辑.html)
- [整套报告的视觉节奏](assets/模板库/整套报告的视觉节奏.html)
- [颜色与渐变](assets/模板库/颜色与渐变.html)
