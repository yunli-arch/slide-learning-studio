# Slide Learning Studio

一个和你逐页制作 PPT 的中文 Codex 技能。先从你喜欢的页面中学习版式，再用自己的内容试排。每页确认后才继续下一页。

## 安装

下载并解压 [main 分支](https://github.com/yunli-arch/slide-learning-studio/archive/refs/heads/main.zip)，将包含 SKILL.md 的目录改名为 slide-learning-studio，放进 ~/.codex/skills/，重新打开 Codex。

生成对照图和整套缩略图的辅助脚本使用 Node.js 和 sharp。若运行环境没有 sharp，可在技能目录执行 `npm install --no-save --package-lock=false sharp`。没有这些依赖时也可以手动对照页面。

## 开始使用

在对话中附上参考稿和自己的材料，复制下面的示例，按需修改。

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

模板库默认保存在当前项目的 `./模板库`，可自行指定其他目录。仓库不附带私人论文或参考图片，首次使用请提供自己的参考页。
