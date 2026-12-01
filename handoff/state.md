# 当前状态（2026-12-01 北京）
- 版本：上游 3.0.1（fork 点 764107e，2026-11-30）
- 已完成：汉化计划已批（2026-12-01 用户批 PR #1）；make build 已通过（退出码 0，2026-12-01 15:50 验证，产物 target/release/silverbullet 与 sb 都在）
- 进行中：PR #2（草稿）· i18n 基础设施 + 字符串清单 · 负责：Muse/GOXF
- 待用户确认：PR #2——批了才开始 P0 翻译
- 已验证（2026-12-01）：全量 vitest 5,259 通过 / 4 失败（500 文件，497 通过 / 3 失败），退出码 1；失败与本轮无关的初步证据：本轮 0 个 .rs 文件改动、未改 plugs/index，queue_notifications.test.ts 单独重跑 3/3 通过（时序抖动）。main 基线对照重跑进行中，结果出来后更新 PR #2 正文。`make check`（cargo clippy）：失败，退出码 101，`silverbullet-server-search` 的 `clippy::chunks_exact_to_as_chunks`（clippy 1.100 新 lint，被 `-D warnings` 拒绝），基线已有问题，与本 PR 无关。`npm run build` 退出码 0；tsc + biome 通过；目标测试 11 通过。
- 未验证 / 待查：PR #2 的 CI 至今 0 次 workflow 运行（Actions 已启用，但 API 查 workflow 列表为空，ci.yml 在 main 上存在；疑似 fork 的 workflow 未注册，需检查 Settings → Actions 或向 main 推一次提交触发注册）
- 下一步：用户批 PR #2 后，按任务清单开始 P0 翻译
- 注意：上游 .gitignore 忽略 AGENTS.md，本仓库的 AGENTS.md 是 git add -f 强制加入的，以后改它也要 -f
