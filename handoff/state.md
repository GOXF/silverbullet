# 当前状态（2026-12-01 北京）
- 版本：上游 3.0.1（fork 点 764107e，2026-11-30）
- 已完成：汉化计划已批（2026-12-01 用户批 PR #1）；make build 已通过（退出码 0，2026-12-01 15:50 验证，产物 target/release/silverbullet 与 sb 都在）
- 进行中：PR #2（草稿）· i18n 基础设施 + 字符串清单 · 负责：Muse/GOXF
- 待用户确认：PR #2——批了才开始 P0 翻译
- 未验证：全量 vitest、cargo clippy（本地进行中）；PR #2 的 CI 待跑
- 下一步：用户批 PR #2 后，按任务清单开始 P0 翻译
- 注意：上游 .gitignore 忽略 AGENTS.md，本仓库的 AGENTS.md 是 git add -f 强制加入的，以后改它也要 -f
