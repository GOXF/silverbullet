# SilverBullet · 项目规则
遵守通用规则（服务器 /root/ops/GLOBAL-RULES.md）。私密信息和机器身份见服务器 /root/ops/projects/SilverBullet.md。本文件与通用规则冲突时先问用户。

## 目标与范围
- 目标：把 SilverBullet 界面汉化成中文，做我们自己的中文版，只在 GOXF/silverbullet fork 里维护，不提 PR 给上游。
- 范围（第一期）：客户端界面字符串（client/、plugs/）及内置插件界面；服务端 Rust 的 CLI、日志文案暂不翻。
- 完成标准：见 docs/zh-CN-localization-plan.md；用户批了计划才动手翻译；翻译按批次开 PR，一个验收单元一个 PR。

## 仓库与分支
- 主线分支：main（fork 自 silverbulletmd/silverbullet，公开）。
- PR 分支命名：goxf/<任务>。一个 AI 一个分支一个 PR；已有负责人的 PR 不碰。
- 合并：用户批；公开仓库，合并前 CI 全绿（merge-check 只针对私有库，本仓库不适用）。

## 门槛
- 沿用上游 CI（.github/workflows/ci.yml）：test-frontend（npm run build、npm run check、npm test）、test-rust（cargo test --workspace）、test-e2e、test-e2e-release。PR 全绿才合。
- 本地验证：make build、make check、make test（见 Makefile）。
- 不另加 ci.yml：上游的已覆盖门槛命令（决定见 handoff/decisions.md）。

## 机器与身份
- 云电脑（本机 VM）：开发、构建、测试。
- 慈云 156.233.225.8：部署（定制镜像替换 silverbullet 容器；空间数据 /opt/silverbullet/space 不动）。详细在服务器 projects/SilverBullet.md。
- 不用本地机器。

## 发版
- 定制镜像部署到慈云服务器，替换现有 silverbullet 容器；空间数据不动。
- 正式版部署要用户批；先在云电脑验证构建再上服务器。

## 红线
- 不动 /opt/silverbullet/space 里的现有数据。
- 不碰服务器上其他项目。
- 大改动先在云电脑验证再上服务器。
- 令牌、密码不进仓库、聊天、记忆。

## 口令
- （暂无）

## 本项目技能
- 通用技能按服务器 /root/ops/skills.md；写代码前用 karpathy-guidelines、ponytail；做界面前默认 frontend-design；测网页用 webapp-testing。
- 本项目暂无专属技能。

## 交接
- 开工：读 handoff/state.md 和 PR 列表；先认领（python3 /root/ops/bin/claim.py）。
- 进行中：草稿 PR 正文写「负责：<工具>/<账号>」和「进度与交接」。
- 合并后：覆盖 handoff/state.md、追加 handoff/log.md、有新决定写 handoff/decisions.md（提交带 [skip ci]）。
