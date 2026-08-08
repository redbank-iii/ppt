const { run } = require("./lib/engine");
const { getStyle } = require("./styles/redbank");

const VQA = `
STRICT VISUAL QUALITY ASSURANCE:
1. NO PAGE NUMBERS anywhere on the slide.
2. NO PROMPT LEAK: Do NOT render any formatting instructions, style directives, layout keywords, hex color codes, font names, pixel dimensions, CSS notation, or technical markup as visible text.
3. If you see instructions like "bold", "orange accent", "left border" — apply them VISUALLY. Do NOT print them as text.
4. Every piece of visible text must be meaningful CONTENT — Chinese text or English proper nouns/technical terms only.
5. Do NOT add any text, numbers, labels, or watermarks not explicitly specified.
6. Do NOT render garbled or nonsensical text. If unsure about a character, omit it.
7. CRITICAL: Words like "Row 1", "Card 1", "light background", "in bold", "with orange accent" are layout instructions for YOU — never render them as visible text on the slide.`;

const slides = [
// ═══ SLIDE 1: 封面 ═══
{
  style: "cover",
  prompt: `封面页。

标题用很大的蓝白色粗体居中：
"红岸三号"

副标题用温暖金色：
"Redbank III"

标语用较小的半透明白色：
"不要回答 · 我们去听"

背景插图：
深空红色螺旋星系, 宇宙背景, 高清摄影, 电影级打光。

底部小字：
"开源阵列望远镜 · Open Source Array Telescope"

整体氛围：深空科技感, 神秘, 前瞻。
${VQA}`
},

// ═══ SLIDE 2: 使命 ═══
{
  style: "normal",
  images: ["/Users/yuechen/home/octos-phone/redbank-iii/concept-art/array-32.png"],
  prompt: `标题用大号蓝白色粗体：
"让深空成像不再是少数机构的特权"

布局：左侧 40% 文字, 右侧 60% 视觉。

左侧——使命陈述：
"2013年, Dragonfly 望远镜阵列用 8 颗 Canon 镜头拍到了超暗弱星系。"
"但单镜成本 $11,500, 代码不开源, 设计不公开。"
"红岸三号要做这件事的反面 — 完全开源, 任何人都能造。"

右侧——红岸三号阵列视觉 (严格参考概念图):
32 个圆柱形望远镜 (3D 打印黑色镜筒) 排成 8×4 网格支架, 星空背景
每个镜筒顶部有 Samyang 相机镜头, 筒身有红色 LED 状态灯
绝对不是卫星天线/射电望远镜大锅 — 是小相机镜头阵列

中间箭头连接：
"$150,000 → $2,000"
"便宜 100 倍"

${VQA}`
},

// ═══ SLIDE 3: 科学目标 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"这些, 用红岸三号就能拍"

布局：2×2 网格, 四个深空目标卡片。

卡片1：
"M31" 大号金色
"仙女座星系"
"4 镜阵列即可解析星系盘"

卡片2：
"M42" 大号金色
"猎户座大星云"
"单台即可拍出"

卡片3：
"B33" 大号金色
"马头星云"
"需要 8+ 镜阵列"

卡片4：
"M16" 大号金色
"创生之柱"
"16 镜阵列可拍轮廓"

每个卡片配对应星系的 NASA 高清图像。

${VQA}`
},

// ═══ SLIDE 4: 设计原则 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"三条不可妥协的原则"

布局：三列横排, 三个大卡片。

卡片1：
"01" 大号橙色数字
"消费级传感器" 金色粗体
"手机传感器 IMX989, 二手手机, 华强北供应链"
"成本压到 1/100"

卡片2：
"02" 大号橙色数字
"数量换质量" 金色粗体
"32 颗叠加, SNR 提升 √N"
"Dragonfly 验证过的路径"

卡片3：
"03" 大号橙色数字
"完全开源" 金色粗体
"CERN-OHL + Apache-2.0"
"BOM 全公开, 任何人都能复制"

${VQA}`
},

// ═══ SLIDE 5: 技术方案 ═══
{
  style: "normal",
  images: ["/Users/yuechen/home/octos-phone/redbank-iii/concept-art/node-samyang3.png"],
  prompt: `标题用大号蓝白色粗体：
"技术方案"

布局：左侧 50% 文字, 右侧 50% 概念图。

左侧——核心思路：
"拆出手机 PCB + sensor 模组" 金色粗体
"放进 3D 打印圆筒望远镜"
"E卡口 + Samyang 135mm f/2.0 镜头"
"ADB 集中控制 + 统一供电"

右侧——概念图：
圆筒望远镜 + Samyang 镜头 + REDBANK III 标识

底部四个大数字：
"$618 单台成本"
"382mm 等效口径"
"100× 成本优势"
"100% 开源"

${VQA}`
},

// ═══ SLIDE 6: 阵列结构 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"数量换质量"

布局：中心大幅视觉 + 两侧说明。

中心——阵列视觉：
32 个圆筒望远镜 (桶状 Redbank III 相机) 排成网格阵列, 统一支架, 星空背景
每个圆筒: 3D 打印黑色镜筒 + Samyang 135mm f/2.0 镜头 + 红色状态灯

左侧——光学布局：
"32 镜同指一天区"
"SNR ×√32 ≈ 5.7"
"等效口径 382mm"

右侧——工程实现：
"3D 打印圆筒节点"
"统一供电 + ADB 控制"
"校正帧管线"

${VQA}`
},

// ═══ SLIDE 7: 硬件参数对比 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"硬件参数对比"

布局：左侧表格, 右侧视觉。

左侧——参数对比表：

| 参数 | Dragonfly | Redbank III |
|------|-----------|-------------|
| 镜头 | Canon 400mm f/2.8L | Samyang 135mm f/2.0 |
| 传感器 | 专业 CCD | IMX989 1英寸 |
| 单镜成本 | $11,500 | $618 |
| 阵列规模 | 8 镜 (后扩至 168) | 32 镜 |
| 开源 | ❌ 闭源 | ✅ 完全开源 |

右侧——视觉：
Samyang 135mm f/2.0 镜头特写 + IMX989 sensor 芯片图

底部注释：
"IMX989: 1英寸, 50MP, 3.76µm 像元"
"Samyang 135mm f/2.0: 67.5mm 等效口径"

${VQA}`
},

// ═══ SLIDE 8: 软件算法 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"叠加算法是真正的创新"

布局：三列横排。

卡片1：
"校正帧" 金色粗体
"Bias / Dark / Flat"
"修掉 Lens Shading 和热噪声"

卡片2：
"星点对齐" 金色粗体
"Astrometry.net + 自研"
"32 节点 × N 帧精确配准"

卡片3：
"叠加输出" 金色粗体
"多帧叠加降噪"
"SNR ×√N"

背景：代码和算法可视化, 数据流。

${VQA}`
},

// ═══ SLIDE 9: 故事 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"从红岸到红岸三号"

布局：时间线。

1969：
"红岸基地" 金色
"《三体》中的红岸基地向外发射信号"

2013：
"Dragonfly 诞生"
"8 颗 Canon 镜头, 但不开源"

2026：
"红岸三号启动" 橙色高亮
"完全开源, 任何人都能造"

未来：
"全球分布式阵列"
"1000 个节点, 统一调度"

${VQA}`
},

// ═══ SLIDE 10: 开源 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"全部开源, 没有任何保留"

布局：2×2 网格。

硬件：
"CERN-OHL-W 2.0"
"3D 打印 STL + BOM"

软件：
"Apache-2.0"
"叠加算法 + ADB 控制"

文档：
"设计原理 + 工程权衡"
"Plan A vs Plan B"

社区：
"GitHub + Discord"
"分级 SKU"

${VQA}`
},

// ═══ SLIDE 11: 参与 ═══
{
  style: "normal",
  prompt: `标题用大号蓝白色粗体：
"三种方式参与"

布局：三列横排。

01：
"自己造一台"
"下载 STL + BOM, $618"

02：
"贡献代码/设计"
"GitHub PR 欢迎"

03：
"加入阵列网络"
"共享数据, 协同观测"

底部大字：
"github.com/redbank-iii" 金色

${VQA}`
},
];

run({
  slideDir: "slides-redbank-iii",
  outFile: "redbank-iii-v2.pptx",
  slides,
  getStyle,
  concurrency: 3,
  imageSize: "4K"
});
