# 当前状态（2026-12-01 北京）
- 版本：上游 3.0.1（fork 点 764107e，2026-11-30）
- 已完成：汉化计划已批（PR #1，2026-12-01 用户批）；PR #2 已合并（2026-12-01 19:15 北京，merge commit 39aa24d）：i18n 基础设施（字典 + 语言切换，默认中文）+ 字符串清单（P0 2,146、P1 2,451、P2 264、Lua 117、suspect 3,474）+ 工单清单（23 张，docs/zh-CN-work-orders.md）；PR #1 随 PR #2 合并自动关了（同日 19:15）
- 已完成：fork 的 Actions 已启用（2026-12-01，经 API PUT actions/permissions）；CI 首次运行全绿：config、test-frontend、test-rust、test-e2e、test-e2e-release 均通过（两轮）；build、docker、docker-website、release 为条件跳过
- 进行中：PR #3（草稿）· W-P0-01 P0 命令面板 · 负责：Muse/GOXF；空提交占位已开，占位锁已释放，翻译尚未开始
- 待用户确认：无（P0-01 翻译按工单直接做；合并仍需用户批 + CI 全绿）
- 已验证（2026-12-01，最终结论）：全量 vitest 分支跑两次（第 1 次 5,259 通过 / 4 失败，第 2 次 5,260 通过 / 3 失败，退出码均为 1），main 对照跑两次（第 2 次干净 worktree 补齐生成的 version.json 后 499 文件、5,255 测试全过，退出码 0）。失败为上游既有的偶发抖动测试，与 PR #2 无关：失败名单每次不同，失败模式全是时序类（5 秒超时、语法树未就绪、装饰为空），navigator、comment_region 在 main 上也失败过，三个失败文件均不 import 本轮改动的任何模块；本轮新增的 8 个测试两次全过。`make check`（cargo clippy）：失败，退出码 101，`silverbullet-server-search` 的 `clippy::chunks_exact_to_as_chunks`（clippy 1.100 新 lint，被 `-D warnings` 拒绝），基线已有问题，与本 PR 无关。`npm run build` 退出码 0；tsc + biome 通过；目标测试 11 通过。CI 上 test-frontend、test-rust、test-e2e、test-e2e-release 全部通过。
- 下一步：按 W-P0-01 工单翻译命令面板（192 条，4 个文件），界面文案包 `t()`，词典条目进 `plug-api/lib/locales/zh.ts`；其余 21 张工单待认领
- 注意：上游 .gitignore 忽略 AGENTS.md，本仓库的 AGENTS.md 是 git add -f 强制加入的，以后改它也要 -f
