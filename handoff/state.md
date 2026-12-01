# 当前状态（2026-12-01 北京）
- 版本：上游 3.0.1（fork 点 764107e，2026-11-30）
- 已完成：汉化计划已批（2026-12-01 用户批 PR #1）；make build 已通过（退出码 0，2026-12-01 15:50 验证，产物 target/release/silverbullet 与 sb 都在）
- 进行中：PR #2（草稿）· i18n 基础设施 + 字符串清单 · 负责：Muse/GOXF
- 待用户确认：PR #2——批了才开始 P0 翻译
- 已验证（2026-12-01，最终结论）：全量 vitest 分支跑两次（第 1 次 5,259 通过 / 4 失败，第 2 次 5,260 通过 / 3 失败，退出码均为 1），main 对照跑两次（第 2 次干净 worktree 补齐生成的 version.json 后 499 文件、5,255 测试全过，退出码 0）。失败为上游既有的偶发抖动测试，与本 PR 无关：失败名单每次不同，失败模式全是时序类（5 秒超时、语法树未就绪、装饰为空），navigator、comment_region 在 main 上也失败过，三个失败文件均不 import 本轮改动的任何模块；本轮新增的 8 个测试两次全过。`make check`（cargo clippy）：失败，退出码 101，`silverbullet-server-search` 的 `clippy::chunks_exact_to_as_chunks`（clippy 1.100 新 lint，被 `-D warnings` 拒绝），基线已有问题，与本 PR 无关。`npm run build` 退出码 0；tsc + biome 通过；目标测试 11 通过。
- 未验证 / 待查：PR #2 的 CI 至今 0 次 workflow 运行（Actions 已启用，但 API 查 workflow 列表为空，ci.yml 在 main 上存在；疑似 fork 的 workflow 未注册，需检查 Settings → Actions 或向 main 推一次提交触发注册）
- 下一步：用户批 PR #2 后，按任务清单开始 P0 翻译
- 注意：上游 .gitignore 忽略 AGENTS.md，本仓库的 AGENTS.md 是 git add -f 强制加入的，以后改它也要 -f
