# Redbank III — Presentation Slides

11-page 4K presentation for Redbank III open-source array telescope.

## Files

- `redbank-iii-v2.pptx` — Final presentation (11 slides, 16:9)
- `generate-redbank-iii.js` — Generation script (Gemini API + VQA)
- `styles-redbank.js` — Style definition (dark tech aesthetic)
- `slides/` — Individual slide images (4K PNG)

## Regenerate

```bash
GEMINI_API_KEY="your-key" node generate-redbank-iii.js
```

## Content

1. 封面
2. 使命
3. 科学目标
4. 设计原则
5. 技术方案 (手机改造)
6. 阵列结构 (32 镜桶状)
7. 硬件参数对比 (Samyang + IMX989 vs Dragonfly)
8. 软件算法
9. 故事
10. 开源
11. 参与

## Style

Deep-space tech aesthetic:
- Background: #0a0e1a → #060912
- Accent: #5b9dff (blue) · #ffb454 (orange)
- Font: Noto Serif SC / Noto Sans SC / JetBrains Mono
