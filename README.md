# 倪海夏·紫微斗数 · Agent Skill

基于倪海夏《天纪》教学体系的紫微斗数算命 Agent Skill。输入出生信息，自动排盘并以倪海夏口吻解读命盘。

## 安装

```bash
cd scripts && npm install
```

## 使用

在 OMC / Claude Code 中直接对话触发：

```
帮我看看命 → 提供出生年月日时+性别 → 自动排盘解读
```

## 依赖

- 排盘引擎：[iztro](https://github.com/SylarLong/iztro) (MIT)
- 格局知识：参考 [ziwei-doushu](https://github.com/Renhuai123/ziwei-doushu) patterns.ts
- 人设：基于倪海夏《天纪》公开教学资料

## 目录结构

```
ni-haixia-ziwei/
├── SKILL.md                 # 主文件：人设+工作流+知识快查
├── scripts/
│   ├── calculate.mjs        # 排盘计算（基于 iztro）
│   └── package.json
├── knowledge/
│   ├── star-meanings.md     # 14主星+辅星含义
│   ├── palace-meanings.md   # 12宫位解读
│   ├── sihua-meanings.md    # 四化系统
│   └── patterns-summary.md  # 30+格局知识库
└── references/
    └── ni-haixia-profile.md # 倪海夏人物资料
```

## License

MIT
