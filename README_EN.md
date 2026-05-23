# MedRule-Deck — Medical Insurance Rule Set Trading Card Pack + Anti-Example Stress Test Platform

Modeling medical insurance flight inspection rules as a trading card pack, with core features:

1. **Package Compliance Checker**: Detects whether user-inputted prescription/drug combinations violate package rules
2. **Anti-Example Generator**: Generates "gray prescriptions" (non-violating but near-threshold) for users to practice identification

Can be used as a training tool and newcomer stress-testing tool. Core is a rule engine + card interface, with LLM only assisting in generating anti-example descriptions (non-core determination).

## Tech Stack

- TypeScript / Node.js
- React + Vite
- Express

## Quick Start

```bash
# Install dependencies
npm install

# Build project
npm run build

# Start dev server
npm run dev

# Run CLI
npx ts-node src/cli/index.ts
```

## Project Structure

```
medrule-deck/
├── src/
│   ├── engine/       # Rule engine
│   ├── card/         # Card management
│   ├── package/      # Package checker
│   ├── anti/         # Anti-example generator
│   ├── cli/          # CLI tool
│   ├── web/          # React web interface
│   ├── api/          # Express API
│   └── data/         # Data persistence
├── data/
│   ├── rules/        # Rule database
│   ├── cards/        # Card data
│   └── packages/     # Package configuration
└── bin/
    └── cli.js        # CLI entry point
```

## Feature Modules

### Rule Engine

Supports loading, matching, determination, and boundary detection of medical insurance flight inspection rules.

### Card System

Trading card management with rarity, combo constraints, and deck strength calculation.

### Package Checker

Input prescription combinations to detect package rule violations, outputting determination results and rectification suggestions.

### Anti-Example Generator

Generates "gray prescriptions" (non-violating but near-threshold), supporting dual modes:
- Rule Engine Mode: Uses rule engine generation when no LLM is available
- LLM-Assisted Mode: Generates natural language descriptions when LLM is available

### Learning/Challenge Mode

Package rule learning, challenge mode, achievement system, and progress tracking.

### Web Interface

React-based card display, compliance checking, anti-example stress testing, and statistics dashboard.

## Usage Examples

```bash
# CLI Mode
npx ts-node src/cli/index.ts check --prescription "Aspirin 100mg x 3 days"
npx ts-node src/cli/index.ts anti --count 5
npx ts-node src/cli/index.ts learn --chapter 1

# Web Mode
npm run dev
# Visit http://localhost:3000
```

---

## Support the Author

If you find this project helpful, feel free to buy me a coffee! ☕

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| Chain | Address |
|-------|---------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |
