# MedRule-Deck — 医保规则集换式卡牌套装+反面教材压测台

将医保飞行检查规则建模为集换式卡牌套餐，核心功能：

1. **套餐合规检查器**：检测用户输入的医嘱/药品组合是否违反套餐规则
2. **反面教材生成器**：生成不违反但接近阈值的「灰色医嘱」供用户练习识别

可作为培训教具和新人压测工具。核心为规则引擎+卡牌界面，LLM仅辅助生成反面教材描述（非核心判别）。

## 技术栈

- TypeScript / Node.js
- React + Vite
- Express

## 快速开始

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 启动开发服务器
npm run dev

# 运行CLI
npx ts-node src/cli/index.ts
```

## 项目结构

```
medrule-deck/
├── src/
│   ├── engine/       # 规则引擎
│   ├── card/         # 卡牌管理
│   ├── package/      # 套餐检查器
│   ├── anti/         # 反面教材生成器
│   ├── cli/          # 命令行工具
│   ├── web/          # React Web界面
│   ├── api/          # Express API
│   └── data/         # 数据持久化
├── data/
│   ├── rules/        # 规则库
│   ├── cards/        # 卡牌数据
│   └── packages/     # 套餐配置
└── bin/
    └── cli.js        # CLI入口
```

## 功能模块

### 规则引擎

支持医保飞行检查规则的加载、匹配、判别和边界检测。

### 卡牌系统

集换式卡牌管理，支持稀有度、组合约束、卡组强度计算。

### 套餐检查器

输入医嘱组合，检测是否违反套餐规则，输出判别结果和整改建议。

### 反面教材生成器

生成「灰色医嘱」（不违规但接近阈值），支持双模式：
- 规则引擎模式：无LLM时使用规则引擎生成
- LLM辅助模式：有LLM时生成自然语言描述

### 学习/闯关模式

套餐规则学习、闯关挑战、成就系统、进度追踪。

### Web界面

React实现的卡牌展示、合规检查、反面教材压测、统计看板。

## 使用示例

```bash
# CLI 模式
npx ts-node src/cli/index.ts check --prescription "阿司匹林 100mg x 3天"
npx ts-node src/cli/index.ts anti --count 5
npx ts-node src/cli/index.ts learn --chapter 1

# Web模式
npm run dev
# 访问 http://localhost:3000
```

---

## 支持作者

如果您觉得这个项目对您有帮助，欢迎打赏支持！
Wechat:gdgdmp
![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| 币种 | 地址 |
|------|------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |