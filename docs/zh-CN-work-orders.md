# SilverBullet 汉化·工单清单

> 来源：`docs/zh-CN-string-inventory.json`（2026-12-01 生成，8,452 条）+ `docs/zh-CN-localization-plan.md`。
> 工单形式按服务器 `/root/ops/STANDARD.md`：不另开 GitHub issues；工单 = 认领（`claim.py`）+ 一个分支一个 PR + 草稿 PR 正文「进度与交接」；状态以 GitHub 实际（PR、分支）为准，`handoff/state.md` 次之。
>
> **前置依赖（所有翻译工单，W-00 除外）**：PR #2（i18n 基础设施 + 清单，分支 `goxf/i18n-infra`）已合并。P0 必须等 PR #2 合并后才能开工；P1/P2 同样依赖 PR #2 的 `t()` 与词典，未合并前只能认领、不能动手翻译。
>
> **提示 toast**：代码里无 `toast(` 调用点，toast 文案已随所在文件分进各批，不单独成批。**suspect 复核**：各批翻译时顺手复核本批文件范围内的 suspect 条目，真文案补翻进词典，非文案忽略，复核结论写进 PR 正文。**合并**要用户批 + CI 全绿；**不部署**（部署另批）。

## 总览

| 工单 | 区域 | 待翻条数 | 顺手复核 suspect | 分支 | 状态 |
| --- | --- | ---: | ---: | --- | --- |
| W-00 | i18n 基础设施（PR #2） | — | — | `goxf/i18n-infra` | 进行中 |
| W-P0-01 | P0 命令面板 | 192 | 21 | `goxf/zh-p0-01-command-palette` | 进行中 |
| W-P0-02 | P0 页面切换与导航 | 289 | 233 | `goxf/zh-p0-02-navigator` | 待认领 |
| W-P0-03 | P0 设置页·空间与用户 | 280 | 260 | `goxf/zh-p0-03-dashboard-settings` | 待认领 |
| W-P0-04 | P0 同步与迁移 | 194 | 75 | `goxf/zh-p0-04-sync-migrate` | 待认领 |
| W-P0-05 | P0 登录、解锁、向导与仪表盘外壳 | 231 | 160 | `goxf/zh-p0-05-login-wizard` | 待认领 |
| W-P0-06 | P0 工作台·查询与数据 | 272 | 245 | `goxf/zh-p0-06-workbench-query-data` | 待认领 |
| W-P0-07 | P0 工作台·其他面板 | 212 | 242 | `goxf/zh-p0-07-workbench-panels` | 待认领 |
| W-P0-08 | P0 编辑器 | 248 | 345 | `goxf/zh-p0-08-editor` | 待认领 |
| W-P0-09 | P0 菜单与通用组件 | 228 | 455 | `goxf/zh-p0-09-menus-components` | 待认领 |
| W-P0-10 | P0 Lua 配置文案 | 117 | 0 | `goxf/zh-p0-10-lua-config` | 待认领 |
| W-P1-01 | P1 syscall·编辑器 | 302 | 30 | `goxf/zh-p1-01-syscalls-editor` | 待认领 |
| W-P1-02 | P1 syscall·空间与系统 | 324 | 40 | `goxf/zh-p1-02-syscalls-space-system` | 待认领 |
| W-P1-03 | P1 syscall·其余与插件钩子 | 202 | 75 | `goxf/zh-p1-03-syscalls-rest-hooks` | 待认领 |
| W-P1-04 | P1 Space Lua 标准库 | 380 | 80 | `goxf/zh-p1-04-space-lua-stdlib` | 待认领 |
| W-P1-05 | P1 Space Lua 引擎与错误提示 | 273 | 270 | `goxf/zh-p1-05-space-lua-engine` | 待认领 |
| W-P1-06 | P1 plug-api syscall 文档 | 258 | 2 | `goxf/zh-p1-06-plugapi-syscalls` | 待认领 |
| W-P1-07 | P1 同步、空间与 plug-api 基础库 | 216 | 136 | `goxf/zh-p1-07-sync-spaces-lib` | 待认领 |
| W-P1-08 | P1 客户端启动、核心与杂项 | 327 | 427 | `goxf/zh-p1-08-client-core` | 待认领 |
| W-P1-09 | P1 渲染与服务层 | 169 | 149 | `goxf/zh-p1-09-render-service` | 待认领 |
| W-P2-01 | P2 索引插件 | 137 | 105 | `goxf/zh-p2-01-index-plug` | 待认领 |
| W-P2-02 | P2 编辑器插件 | 71 | 30 | `goxf/zh-p2-02-editor-plug` | 待认领 |
| W-P2-03 | P2 对象图谱插件 | 56 | 94 | `goxf/zh-p2-03-object-graph` | 待认领 |

合计待翻：P0 2146 条 + Lua 117 条 + P1 2451 条 + P2 264 条 = 4978 条；suspect 待复核 3474 条。

## 怎么认领一张工单（任何人续上都走这套）

1. 读 `docs/zh-CN-localization-plan.md`、`AGENTS.md`、`handoff/state.md`，看 PR 列表确认这张工单没人做。
2. 认领（退出码 0 才算占到，1 说明有人在做，先看是谁、别开工）：
   `python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh <工单号>" --who <工具>/<账号> --eta <北京时间>`
   （关键词见各工单；占位超过 24 小时算过期，可接手但要先在 PR 或占位里留言。）
3. 从 `main` 拉最新（确认 PR #2 已合并），开分支 `goxf/<任务>`（见各工单），马上开空草稿 PR（`git commit --allow-empty` 先占位后干活），PR 正文写「负责：<工具>/<账号> · 预计 <北京时间>」和「进度与交接」。
4. 按工单文件列表翻译：清单来源 `docs/zh-CN-string-inventory.json`，按文件 + level 过滤；界面文案包 `t()`，词典条目进 `plug-api/lib/locales/zh.ts`（英文原文即键；`{name}` 插值保留；专有名词、代码、URL、品牌名不翻）。
5. 每完成一块：推送 + 更新 PR 正文「进度与交接」。验证：`npm run build` + `make check` + 本批相关 vitest；通过后报用户批合并。
6. 合并后：覆盖 `handoff/state.md`、追加 `handoff/log.md`（提交带 `[skip ci]`）；本工单状态改成已完成。

## W-00 i18n 基础设施（PR #2 已开）

- 状态：进行中
- 负责人：GOXF
- 范围：i18n 基础设施 + 字符串清单（计划第 1、2 步）：客户端集中字典 + 语言切换（默认中文，未翻译回落英文）；字符串清单 `docs/zh-CN-string-inventory.json`（脚本 `scripts/extract-i18n-strings.ts` 可重跑）。
- 待翻：0 条；顺手复核 suspect：0 条
- 前置依赖：无（本工单就是前置条件；所有翻译工单都等它合并）。
- 验收标准：`npm run build`、`make check`、目标 vitest（`plug-api/lib/i18n.test.ts`、`client/workbench/configuration/schema.test.ts`）通过；PR 的 CI 全绿。
- 认领：已认领：GOXF。服务器占位未新建——`claim.py` 查重命中 PR #2（负责 Muse/GOXF），确认本就是 GOXF 在做，无需另占。PR：[GOXF/silverbullet#2](https://github.com/GOXF/silverbullet/pull/2)（分支 `goxf/i18n-infra`）。
- 分支：`goxf/i18n-infra`（一个分支一个 PR；已有负责人的 PR 不碰）

## W-P0-01 P0 命令面板

- 状态：进行中
- 负责人：GOXF（已认领，待 PR #2 合并后开工）
- 范围：命令定义与命令面板过滤框文案（命令名、描述、过滤框提示）。
- 待翻：192 条（P0）；顺手复核 suspect：21 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：已认领：GOXF（服务器占位 `GOXF_silverbullet__p0-01-command-palette.txt`，预计 2026-12-02 18:00，认领于 2026-12-01 17:06 北京；待 PR #2 合并后开分支 + 草稿 PR 开工，届时按流程释放占位）
- 分支：`goxf/zh-p0-01-command-palette`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 4 个文件，括号内为本批待翻条数）：
  - `client/components/filter.tsx`（13）
  - `client/editor_commands.ts`（144）
  - `client/navigator/commands.ts`（24）
  - `client/workbench/commands.tsx`（11）

## W-P0-02 P0 页面切换与导航

- 状态：待认领
- 范围：页面切换器、导航视图、空间树、修订预览等。
- 待翻：289 条（P0）；顺手复核 suspect：233 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-02 navigator" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-02-navigator`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 46 个文件，括号内为本批待翻条数）：
  - `client/navigator/builtins.ts`（10）
  - `client/navigator/lua_views.ts`（6）
  - `client/navigator/move_by_rename.ts`（1）
  - `client/navigator/navigator.ts`（3）
  - `client/navigator/page_widget_logic.ts`（3）
  - `client/navigator/panel_lifecycle.ts`（2）
  - `client/navigator/plug_views.ts`（3）
  - `client/navigator/registry.ts`（1）
  - `client/navigator/rows_markdown.ts`（2）
  - `client/navigator/table_model.ts`（1）
  - `client/navigator/ui/activation.ts`（4）
  - `client/navigator/ui/commands.ts`（2）
  - `client/navigator/ui/components/content_view.tsx`（1）
  - `client/navigator/ui/components/create_row.tsx`（2）
  - `client/navigator/ui/components/document_view.tsx`（7）
  - `client/navigator/ui/components/list_view.tsx`（1）
  - `client/navigator/ui/components/loading_indicator.tsx`（1）
  - `client/navigator/ui/components/nav_error_boundary.tsx`（2）
  - `client/navigator/ui/components/nav_root.tsx`（12）
  - `client/navigator/ui/components/page_widget.tsx`（1）
  - `client/navigator/ui/components/page_widget_frame.tsx`（5）
  - `client/navigator/ui/components/panel_view_body.tsx`（1）
  - `client/navigator/ui/components/revision_preview.tsx`（8）
  - `client/navigator/ui/components/row_item.tsx`（1）
  - `client/navigator/ui/components/row_markdown.tsx`（2）
  - `client/navigator/ui/document_row_state.ts`（1）
  - `client/navigator/ui/engine.ts`（4）
  - `client/navigator/ui/expansion.ts`（4）
  - `client/navigator/ui/file_drop_upload.ts`（5）
  - `client/navigator/ui/hooks/use_derived.ts`（1）
  - `client/navigator/ui/hooks/use_panel_events.ts`（1）
  - `client/navigator/ui/keyboard.ts`（3）
  - `client/navigator/ui/panels.tsx`（1）
  - `client/navigator/view_defaults.ts`（6）
  - `client/navigator/view_spec.ts`（81）
  - `client/navigator/view_value.ts`（12）
  - `client/navigator/views/anchors.ts`（2）
  - `client/navigator/views/commands.ts`（4）
  - `client/navigator/views/pages.ts`（8）
  - `client/navigator/views/revision_preview.ts`（1）
  - `client/navigator/views/revisions.ts`（41）
  - `client/navigator/views/space_tree.ts`（15）
  - `client/navigator/views/space_tree_order.ts`（4）
  - `client/navigator/views/tags.ts`（2）
  - `client/navigator/views/types.ts`（1）
  - `client/navigator/views/workbench.ts`（10）

## W-P0-03 P0 设置页·空间与用户

- 状态：待认领
- 范围：空间仪表盘设置页（空间表单/列表、用户、API/MCP 接入、配置页）。
- 待翻：280 条（P0）；顺手复核 suspect：260 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-03 dashboard-settings" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-03-dashboard-settings`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 38 个文件，括号内为本批待翻条数）：
  - `client/dashboard/api.ts`（3）
  - `client/dashboard/components/AccessGrid.tsx`（8）
  - `client/dashboard/components/ApisView.tsx`（11）
  - `client/dashboard/components/ConnectedApps.tsx`（7）
  - `client/dashboard/components/McpSection.tsx`（6）
  - `client/dashboard/components/NewSpaceStarter.tsx`（3）
  - `client/dashboard/components/ProfileView.tsx`（6）
  - `client/dashboard/components/SearchSettings.tsx`（3）
  - `client/dashboard/components/SectionedPage.tsx`（2）
  - `client/dashboard/components/ServerSettingsView.tsx`（3）
  - `client/dashboard/components/SpaceEditor.tsx`（6）
  - `client/dashboard/components/SpaceForm.tsx`（44）
  - `client/dashboard/components/SpaceList.tsx`（10）
  - `client/dashboard/components/SpaceSearchSection.tsx`（5）
  - `client/dashboard/components/UsersView.tsx`（52）
  - `client/dashboard/field_errors.ts`（3）
  - `client/dashboard/git_draft.ts`（4）
  - `client/dashboard/git_remote.ts`（1）
  - `client/dashboard/mcp.ts`（3）
  - `client/dashboard/remove_space.ts`（4）
  - `client/dashboard/routes.ts`（5）
  - `client/dashboard/runtime_availability.ts`（2）
  - `client/dashboard/shared_login.ts`（2）
  - `client/dashboard/space_settings.ts`（6）
  - `client/dashboard/starter_kits.ts`（2）
  - `client/workbench/configuration/changed_mark.tsx`（2）
  - `client/workbench/configuration/chord.tsx`（6）
  - `client/workbench/configuration/configuration_commands.ts`（13）
  - `client/workbench/configuration/configuration_model.ts`（2）
  - `client/workbench/configuration/configuration_view.tsx`（10）
  - `client/workbench/configuration/font_select.tsx`（12）
  - `client/workbench/configuration/key_bindings_section.tsx`（9）
  - `client/workbench/configuration/keys.ts`（6）
  - `client/workbench/configuration/layout.ts`（3）
  - `client/workbench/configuration/layout_control.tsx`（3）
  - `client/workbench/configuration/options_section.tsx`（7）
  - `client/workbench/configuration/theme_options.ts`（2）
  - `client/workbench/configuration/theme_select.tsx`（4）

## W-P0-04 P0 同步与迁移

- 状态：待认领
- 范围：Git 同步页与空间迁移流程。
- 待翻：194 条（P0）；顺手复核 suspect：75 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-04 sync-migrate" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-04-sync-migrate`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 5 个文件，括号内为本批待翻条数）：
  - `client/dashboard/components/GitSyncPage.tsx`（92）
  - `client/dashboard/components/migrate/MigrateFlow.tsx`（38）
  - `client/dashboard/git_sync_copy.ts`（28）
  - `client/dashboard/migrate.tsx`（1）
  - `client/dashboard/migrate_model.ts`（35）

## W-P0-05 P0 登录、解锁、向导与仪表盘外壳

- 状态：待认领
- 范围：登录/解锁、首次设置向导（OIDC 向导、Admin/Space/Done 步骤）、仪表盘外壳与状态页。
- 待翻：231 条（P0）；顺手复核 suspect：160 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-05 login-wizard" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-05-login-wizard`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 23 个文件，括号内为本批待翻条数）：
  - `client/auth/device_flow.ts`（8）
  - `client/dashboard/FolderPicker.tsx`（7）
  - `client/dashboard/central.tsx`（16）
  - `client/dashboard/components/App.tsx`（12）
  - `client/dashboard/components/AuthHeader.tsx`（1）
  - `client/dashboard/components/AuthenticationView.tsx`（19）
  - `client/dashboard/components/CentralUnlock.tsx`（29）
  - `client/dashboard/components/Login.tsx`（5）
  - `client/dashboard/components/LoginForm.tsx`（9）
  - `client/dashboard/components/OidcWizard.tsx`（45）
  - `client/dashboard/components/SignedOut.tsx`（6）
  - `client/dashboard/components/SpaceLogin.tsx`（6）
  - `client/dashboard/components/UpdateNotice.tsx`（7）
  - `client/dashboard/components/Wizard.tsx`（2）
  - `client/dashboard/components/status/RuntimesStatus.tsx`（14）
  - `client/dashboard/components/status/SearchStatus.tsx`（2）
  - `client/dashboard/components/status/SyncStatus.tsx`（4）
  - `client/dashboard/components/wizard/AdminStep.tsx`（9）
  - `client/dashboard/components/wizard/DoneStep.tsx`（3）
  - `client/dashboard/components/wizard/SpaceStep.tsx`（9）
  - `client/dashboard/encryption.ts`（10）
  - `client/dashboard/update_notice.ts`（1）
  - `client/dashboard/wizard.ts`（7）

## W-P0-06 P0 工作台·查询与数据

- 状态：待认领
- 范围：查询编辑器与数据/对象模型面板。
- 待翻：272 条（P0）；顺手复核 suspect：245 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-06 workbench-query-data" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-06-workbench-query-data`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 31 个文件，括号内为本批待翻条数）：
  - `client/workbench/data/data_model.ts`（5）
  - `client/workbench/data/data_view.tsx`（12）
  - `client/workbench/data/icon_picker.tsx`（2）
  - `client/workbench/data/pins.ts`（1）
  - `client/workbench/data/schema/attribute_row.tsx`（11）
  - `client/workbench/data/schema/enum_chip_cases.ts`（13）
  - `client/workbench/data/schema/enum_editor.tsx`（18）
  - `client/workbench/data/schema/enum_values.ts`（1）
  - `client/workbench/data/schema/page_template.ts`（4）
  - `client/workbench/data/schema/schema_drafts.ts`（5）
  - `client/workbench/data/schema/schema_links.ts`（2）
  - `client/workbench/data/schema/schema_type.ts`（6）
  - `client/workbench/data/schema/schema_view.tsx`（23）
  - `client/workbench/data/schema/type_editor.tsx`（15）
  - `client/workbench/data/tag_list_view.tsx`（10）
  - `client/workbench/query/query_attributes.ts`（2）
  - `client/workbench/query/query_bar.tsx`（6）
  - `client/workbench/query/query_clauses.tsx`（35）
  - `client/workbench/query/query_edits.ts`（3）
  - `client/workbench/query/query_filter_editor.tsx`（9）
  - `client/workbench/query/query_from.ts`（9）
  - `client/workbench/query/query_open.ts`（1）
  - `client/workbench/query/query_ops.ts`（15）
  - `client/workbench/query/query_pane.tsx`（6）
  - `client/workbench/query/query_parse.ts`（15）
  - `client/workbench/query/query_preview.ts`（2）
  - `client/workbench/query/query_preview.tsx`（4）
  - `client/workbench/query/query_select.tsx`（27）
  - `client/workbench/query/query_source.ts`（1）
  - `client/workbench/query/query_templates.ts`（1）
  - `client/workbench/query/query_text.ts`（8）

## W-P0-07 P0 工作台·其他面板

- 状态：待认领
- 范围：库、总览、控制台、维护、脚本、样式等面板。
- 待翻：212 条（P0）；顺手复核 suspect：242 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-07 workbench-panels" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-07-workbench-panels`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 36 个文件，括号内为本批待翻条数）：
  - `client/workbench/code/code_view.tsx`（3）
  - `client/workbench/console/console_log.ts`（3）
  - `client/workbench/console/console_session.ts`（4）
  - `client/workbench/console/console_view.tsx`（5）
  - `client/workbench/console/entry_actions.ts`（3）
  - `client/workbench/console/history.ts`（1）
  - `client/workbench/console/log_filter.ts`（1）
  - `client/workbench/console/log_view.tsx`（6）
  - `client/workbench/console/repl_input.tsx`（2）
  - `client/workbench/libraries/libraries_backend.ts`（12）
  - `client/workbench/libraries/libraries_commands.ts`（12）
  - `client/workbench/libraries/libraries_model.ts`（12）
  - `client/workbench/libraries/libraries_view.tsx`（27）
  - `client/workbench/libraries/library_requires.ts`（2）
  - `client/workbench/libraries/library_status.ts`（6）
  - `client/workbench/maintenance/maintenance.ts`（2）
  - `client/workbench/maintenance/maintenance_sources.ts`（1）
  - `client/workbench/maintenance/maintenance_view.tsx`（21）
  - `client/workbench/overview/activity.ts`（1）
  - `client/workbench/overview/overview.ts`（2）
  - `client/workbench/overview/overview_heatmap.tsx`（7）
  - `client/workbench/overview/overview_links.ts`（2）
  - `client/workbench/overview/overview_parts.tsx`（1）
  - `client/workbench/overview/overview_view.tsx`（32）
  - `client/workbench/scripts/scripts.ts`（4）
  - `client/workbench/scripts/scripts_view.tsx`（13）
  - `client/workbench/shared/action.ts`（1）
  - `client/workbench/shared/action_menu.tsx`（1）
  - `client/workbench/shared/block_ui.tsx`（5）
  - `client/workbench/shared/blocks.ts`（1）
  - `client/workbench/shared/git_state.ts`（2）
  - `client/workbench/shared/lua_error.tsx`（3）
  - `client/workbench/shared/source_frames.ts`（1）
  - `client/workbench/shared/value_preview.ts`（1）
  - `client/workbench/shared/value_tree.tsx`（3）
  - `client/workbench/styles/styles_view.tsx`（9）

## W-P0-08 P0 编辑器

- 状态：待认领
- 范围：CodeMirror 编辑器（语法高亮、编辑行为、部件）。
- 待翻：248 条（P0）；顺手复核 suspect：345 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-08 editor" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-08-editor`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 48 个文件，括号内为本批待翻条数）：
  - `client/codemirror/decoration_regions.ts`（1）
  - `client/codemirror/editing/clean.ts`（1）
  - `client/codemirror/editing/editor_paste.ts`（12）
  - `client/codemirror/editing/ios_completion.ts`（1）
  - `client/codemirror/editing/ios_enter.ts`（3）
  - `client/codemirror/editing/list_indent.ts`（8）
  - `client/codemirror/editing/markdown_enter.ts`（3）
  - `client/codemirror/editing/pointer_preview.ts`（1）
  - `client/codemirror/editing/smart_quotes.ts`（8）
  - `client/codemirror/editor_state.ts`（26）
  - `client/codemirror/line_geometry.ts`（2）
  - `client/codemirror/line_handle.ts`（3）
  - `client/codemirror/lint.ts`（1）
  - `client/codemirror/selection_bubble.ts`（3）
  - `client/codemirror/selection_edges.ts`（1）
  - `client/codemirror/syntax/at_mention.ts`（2）
  - `client/codemirror/syntax/attribute.ts`（3）
  - `client/codemirror/syntax/baked_section.ts`（9）
  - `client/codemirror/syntax/block.ts`（1）
  - `client/codemirror/syntax/block_quote.ts`（1）
  - `client/codemirror/syntax/code_copy.ts`（4）
  - `client/codemirror/syntax/comment_region.ts`（3）
  - `client/codemirror/syntax/conflict_markers.ts`（23）
  - `client/codemirror/syntax/data_block_preview.ts`（3）
  - `client/codemirror/syntax/fenced_code.ts`（1）
  - `client/codemirror/syntax/footnote.ts`（10）
  - `client/codemirror/syntax/frontmatter.ts`（4）
  - `client/codemirror/syntax/frontmatter_preview.ts`（1）
  - `client/codemirror/syntax/hashtag.ts`（2）
  - `client/codemirror/syntax/hide_mark.ts`（12）
  - `client/codemirror/syntax/inline_content.ts`（1）
  - `client/codemirror/syntax/line_wrapper.ts`（1）
  - `client/codemirror/syntax/link.ts`（2）
  - `client/codemirror/syntax/object_preview.ts`（20）
  - `client/codemirror/syntax/table.ts`（2）
  - `client/codemirror/syntax/task.ts`（3）
  - `client/codemirror/syntax/wiki_link.ts`（1）
  - `client/codemirror/syntax/wiki_link_processor.ts`（4）
  - `client/codemirror/util.ts`（3）
  - `client/codemirror/widgets/block_span.ts`（1）
  - `client/codemirror/widgets/directive_actions.ts`（4）
  - `client/codemirror/widgets/directive_at.ts`（3）
  - `client/codemirror/widgets/html_widget.ts`（6）
  - `client/codemirror/widgets/iframe_widget.ts`（1）
  - `client/codemirror/widgets/lua_widget.ts`（12）
  - `client/codemirror/widgets/top_bottom_panels.ts`（4）
  - `client/codemirror/widgets/widget_util.ts`（14）
  - `client/editor_ui.tsx`（13）

## W-P0-09 P0 菜单与通用组件

- 状态：待认领
- 范围：各类菜单、通用 UI 组件、采集视图、配置管理。
- 待翻：228 条（P0）；顺手复核 suspect：455 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-09 menus-components" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-09-menus-components`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 54 个文件，括号内为本批待翻条数）：
  - `client/capture/CaptureController.tsx`（7）
  - `client/capture/CaptureView.tsx`（8）
  - `client/capture/intake.ts`（7）
  - `client/capture/invocation.ts`（2）
  - `client/capture/store.ts`（1）
  - `client/capture/types.ts`（1）
  - `client/codemirror/line_menu.ts`（11）
  - `client/codemirror/widgets/block_menu.ts`（9）
  - `client/codemirror/widgets/directive_menu.ts`（4）
  - `client/codemirror/widgets/widget_menu.ts`（2）
  - `client/components/basic_modals.tsx`（8）
  - `client/components/choose_version.tsx`（3）
  - `client/components/chrome_icons.tsx`（3）
  - `client/components/forward_shortcuts.ts`（1）
  - `client/components/icon_picker_modal.tsx`（2）
  - `client/components/keyboard_bar.tsx`（2）
  - `client/components/pick_many.tsx`（1）
  - `client/components/popup_menu.ts`（6）
  - `client/components/profile_button.tsx`（10）
  - `client/components/top_bar.tsx`（7）
  - `client/config_management/config_block.ts`（3）
  - `client/config_management/managed_edit.ts`（2）
  - `client/config_management/managed_lua.ts`（15）
  - `client/config_management/schema_block.ts`（1）
  - `client/config_management/schema_lua.ts`（4）
  - `client/dashboard/components/BindingFields.tsx`（10）
  - `client/dashboard/components/DashboardProfileMenu.tsx`（1）
  - `client/navigator/ui/components/dock_menu.tsx`（6）
  - `client/search/server_search.ts`（1）
  - `plug-api/ui/alert.tsx`（1）
  - `plug-api/ui/button.tsx`（1）
  - `plug-api/ui/caret.tsx`（3）
  - `plug-api/ui/copy_button.tsx`（1）
  - `plug-api/ui/field.tsx`（2）
  - `plug-api/ui/icon.tsx`（1）
  - `plug-api/ui/icon_picker.tsx`（5）
  - `plug-api/ui/icons/registry.ts`（3）
  - `plug-api/ui/password_input.tsx`（4）
  - `plug-api/ui/progress.tsx`（1）
  - `plug-api/ui/resize_handle.tsx`（3）
  - `plug-api/ui/row_actions.tsx`（1）
  - `plug-api/ui/row_menu.tsx`（3）
  - `plug-api/ui/row_text.tsx`（1）
  - `plug-api/ui/search_admin_format.ts`（22）
  - `plug-api/ui/search_admin_model.ts`（2）
  - `plug-api/ui/search_index_status.tsx`（1）
  - `plug-api/ui/search_model_picker.tsx`（12）
  - `plug-api/ui/search_space_settings.tsx`（4）
  - `plug-api/ui/search_spaces_table.tsx`（4）
  - `plug-api/ui/section_nav.tsx`（1）
  - `plug-api/ui/segmented_control.tsx`（1）
  - `plug-api/ui/starter.tsx`（3）
  - `plug-api/ui/starter_gallery.tsx`（3）
  - `plug-api/ui/tree_view.tsx`（7）

## W-P0-10 P0 Lua 配置文案

- 状态：待认领
- 范围：Std Config.md 的 label/description（设置页经 t() 渲染）。
- 待翻：117 条（lua）；顺手复核 suspect：0 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批 label/description 译文准确，设置页经 `t()` 渲染无缺文案；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P0-10 lua-config" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p0-10-lua-config`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 1 个文件，括号内为本批待翻条数）：
  - `libraries/Library/Std/Config.md`（117）

## W-P1-01 P1 syscall·编辑器

- 状态：待认领
- 范围：编辑器类 syscall 的描述文案。
- 待翻：302 条（P1）；顺手复核 suspect：30 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-01 syscalls-editor" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-01-syscalls-editor`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 5 个文件，括号内为本批待翻条数）：
  - `client/plugos/syscalls/client_code_widget.ts`（1）
  - `client/plugos/syscalls/code_widget.ts`（7）
  - `client/plugos/syscalls/editor.ts`（252）
  - `client/plugos/syscalls/language.ts`（7）
  - `client/plugos/syscalls/markdown.ts`（35）

## W-P1-02 P1 syscall·空间与系统

- 状态：待认领
- 范围：空间/系统/配置/数据存储类 syscall 描述。
- 待翻：324 条（P1）；顺手复核 suspect：40 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-02 syscalls-space-system" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-02-syscalls-space-system`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 8 个文件，括号内为本批待翻条数）：
  - `client/plugos/syscalls/config.ts`（34）
  - `client/plugos/syscalls/datastore.ts`（20）
  - `client/plugos/syscalls/index.ts`（57）
  - `client/plugos/syscalls/mq.ts`（16）
  - `client/plugos/syscalls/service_registry.ts`（13）
  - `client/plugos/syscalls/space.ts`（97）
  - `client/plugos/syscalls/sync.ts`（19）
  - `client/plugos/syscalls/system.ts`（68）

## W-P1-03 P1 syscall·其余与插件钩子

- 状态：待认领
- 范围：其余 syscall 描述 + 插件钩子文案。
- 待翻：202 条（P1）；顺手复核 suspect：75 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-03 syscalls-rest-hooks" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-03-syscalls-rest-hooks`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 26 个文件，括号内为本批待翻条数）：
  - `client/plugos/hooks/code_widget.ts`（1）
  - `client/plugos/hooks/command.ts`（2）
  - `client/plugos/hooks/document_editor.ts`（1）
  - `client/plugos/hooks/event.ts`（5）
  - `client/plugos/hooks/mq.ts`（5）
  - `client/plugos/hooks/plug_namespace.ts`（7）
  - `client/plugos/hooks/slash_command.ts`（9）
  - `client/plugos/hooks/syscall.ts`（2）
  - `client/plugos/plug.ts`（3）
  - `client/plugos/plug_compile.ts`（6）
  - `client/plugos/sandboxes/worker_sandbox.ts`（6）
  - `client/plugos/syscalls/asset.ts`（9）
  - `client/plugos/syscalls/capture.ts`（12）
  - `client/plugos/syscalls/clientStore.ts`（8）
  - `client/plugos/syscalls/event.ts`（10）
  - `client/plugos/syscalls/fetch.ts`（11）
  - `client/plugos/syscalls/icon.ts`（15）
  - `client/plugos/syscalls/jsonschema.ts`（11）
  - `client/plugos/syscalls/navigator.ts`（20）
  - `client/plugos/syscalls/oauth.ts`（3）
  - `client/plugos/syscalls/page_vars.ts`（16）
  - `client/plugos/syscalls/search.ts`（10）
  - `client/plugos/syscalls/shell.ts`（6）
  - `client/plugos/syscalls/theme.ts`（11）
  - `client/plugos/system.ts`（8）
  - `client/plugos/worker_runtime.ts`（5）

## W-P1-04 P1 Space Lua 标准库

- 状态：待认领
- 范围：Lua 标准库函数描述。
- 待翻：380 条（P1）；顺手复核 suspect：80 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-04 space-lua-stdlib" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-04-space-lua-stdlib`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 15 个文件，括号内为本批待翻条数）：
  - `client/space_lua/stdlib.ts`（63）
  - `client/space_lua/stdlib/crypto.ts`（6）
  - `client/space_lua/stdlib/encoding.ts`（12）
  - `client/space_lua/stdlib/format.ts`（11）
  - `client/space_lua/stdlib/js.ts`（24）
  - `client/space_lua/stdlib/load.ts`（5）
  - `client/space_lua/stdlib/math.ts`（57）
  - `client/space_lua/stdlib/net.ts`（28）
  - `client/space_lua/stdlib/os.ts`（22）
  - `client/space_lua/stdlib/pattern.ts`（9）
  - `client/space_lua/stdlib/prng.ts`（6）
  - `client/space_lua/stdlib/space_lua.ts`（38）
  - `client/space_lua/stdlib/string.ts`（35）
  - `client/space_lua/stdlib/string_pack.ts`（21）
  - `client/space_lua/stdlib/table.ts`（43）

## W-P1-05 P1 Space Lua 引擎与错误提示

- 状态：待认领
- 范围：Lua 引擎报错、解析/求值提示。
- 待翻：273 条（P1）；顺手复核 suspect：270 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-05 space-lua-engine" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-05-space-lua-engine`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 27 个文件，括号内为本批待翻条数）：
  - `client/space_lua/aggregates.ts`（29）
  - `client/space_lua/api_documentation.ts`（8）
  - `client/space_lua/ast.ts`（33）
  - `client/space_lua/budget.ts`（7）
  - `client/space_lua/budget_ui.ts`（1）
  - `client/space_lua/dependencies.ts`（2）
  - `client/space_lua/error_hints.ts`（25）
  - `client/space_lua/eval.ts`（23）
  - `client/space_lua/fragment.ts`（1）
  - `client/space_lua/labels.ts`（4）
  - `client/space_lua/numeric.ts`（1）
  - `client/space_lua/page_scope.ts`（5）
  - `client/space_lua/page_var_edit.ts`（4）
  - `client/space_lua/parse.ts`（32）
  - `client/space_lua/pretty_print.ts`（11）
  - `client/space_lua/quarantine.ts`（2）
  - `client/space_lua/query_collection.ts`（1）
  - `client/space_lua/render_lua_markdown.ts`（12）
  - `client/space_lua/render_thread.ts`（1）
  - `client/space_lua/render_widget.ts`（2）
  - `client/space_lua/rp.bench.ts`（18）
  - `client/space_lua/runtime.ts`（22）
  - `client/space_lua/runtime_json.ts`（6）
  - `client/space_lua/sliq_null.ts`（1）
  - `client/space_lua/syscalls.ts`（15）
  - `client/space_lua/widget_marks.ts`（1）
  - `client/space_lua_api.ts`（6）

## W-P1-06 P1 plug-api syscall 文档

- 状态：待认领
- 范围：plug-api 侧 syscall 的 TS 文档注释文案。
- 待翻：258 条（P1）；顺手复核 suspect：2 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-06 plugapi-syscalls" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-06-plugapi-syscalls`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 22 个文件，括号内为本批待翻条数）：
  - `plug-api/syscall.ts`（1）
  - `plug-api/syscalls/asset.ts`（3）
  - `plug-api/syscalls/client_store.ts`（3）
  - `plug-api/syscalls/code_widget.ts`（1）
  - `plug-api/syscalls/config.ts`（10）
  - `plug-api/syscalls/datastore.ts`（11）
  - `plug-api/syscalls/editor.ts`（107）
  - `plug-api/syscalls/event.ts`（3）
  - `plug-api/syscalls/icon.ts`（1）
  - `plug-api/syscalls/index.ts`（23）
  - `plug-api/syscalls/jsonschema.ts`（3）
  - `plug-api/syscalls/language.ts`（2）
  - `plug-api/syscalls/lua.ts`（6）
  - `plug-api/syscalls/markdown.ts`（5）
  - `plug-api/syscalls/mq.ts`（8）
  - `plug-api/syscalls/search.ts`（4）
  - `plug-api/syscalls/shell.ts`（1）
  - `plug-api/syscalls/space.ts`（38）
  - `plug-api/syscalls/sync.ts`（3）
  - `plug-api/syscalls/system.ts`（20）
  - `plug-api/syscalls/theme.ts`（4）
  - `plug-api/syscalls/yaml.ts`（1）

## W-P1-07 P1 同步、空间与 plug-api 基础库

- 状态：待认领
- 范围：同步/空间 primitives 与 plug-api 基础库文案。
- 待翻：216 条（P1）；顺手复核 suspect：136 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-07 sync-spaces-lib" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-07-sync-spaces-lib`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 31 个文件，括号内为本批待翻条数）：
  - `client/logout.ts`（16）
  - `client/space.ts`（7）
  - `client/space_theme.ts`（9）
  - `client/spaces/checked_space_primitives.ts`（6）
  - `client/spaces/client_id.ts`（2）
  - `client/spaces/evented_space_primitives.ts`（7）
  - `client/spaces/folder_sync.ts`（3）
  - `client/spaces/http_space_primitives.ts`（28）
  - `client/spaces/revision.ts`（2）
  - `client/spaces/server_api.ts`（1）
  - `client/spaces/sync.ts`（46）
  - `client/sync_notification.ts`（11）
  - `plug-api/constants.ts`（5）
  - `plug-api/lib/crypto.ts`（4）
  - `plug-api/lib/fonts.ts`（19）
  - `plug-api/lib/i18n.ts`（2）
  - `plug-api/lib/json.ts`（1）
  - `plug-api/lib/library_pages.ts`（1）
  - `plug-api/lib/link_write.ts`（1）
  - `plug-api/lib/locales/zh.ts`（2）
  - `plug-api/lib/panel_styles.ts`（1）
  - `plug-api/lib/ref.ts`（9）
  - `plug-api/lib/resolve.ts`（1）
  - `plug-api/lib/shortcut.ts`（1）
  - `plug-api/lib/tags.ts`（1）
  - `plug-api/lib/themes.ts`（5）
  - `plug-api/lib/tree.bench.ts`（11）
  - `plug-api/lib/tree_order.ts`（3）
  - `plug-api/lib/yaml.ts`（4）
  - `plug-api/types/manifest.ts`（4）
  - `plug-api/types/search_admin.ts`（3）

## W-P1-08 P1 客户端启动、核心与杂项

- 状态：待认领
- 范围：客户端启动、核心逻辑与杂项文件帮助/报错。
- 待翻：327 条（P1）；顺手复核 suspect：427 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-08 client-core" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-08-client-core`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 48 个文件，括号内为本批待翻条数）：
  - `client/accounts.ts`（1）
  - `client/asset_bundle/bundle.ts`（1）
  - `client/baked_sections/bake.ts`（6）
  - `client/baked_sections/regions.ts`（1）
  - `client/boot.ts`（31）
  - `client/boot_config.ts`（3）
  - `client/boot_fetch.ts`（5）
  - `client/client.ts`（96）
  - `client/client_system.ts`（18）
  - `client/clipboard.ts`（2）
  - `client/config.ts`（5）
  - `client/content_manager.ts`（33）
  - `client/data/client_kv.ts`（2）
  - `client/data/datastore.ts`（1）
  - `client/data/indexeddb_kv_primitives.ts`（2）
  - `client/data/memory_kv_primitives.ts`（1）
  - `client/data/mq.datastore.ts`（7）
  - `client/data/object_index.ts`（30）
  - `client/document_editor.ts`（6）
  - `client/document_editor_resolver.ts`（3）
  - `client/external_merge.ts`（1）
  - `client/lib/keyboard_viewport.ts`（3）
  - `client/lib/line_diff.ts`（1）
  - `client/lib/logger.ts`（2）
  - `client/lib/markup_buttons.ts`（4）
  - `client/lib/node_contexts.ts`（5）
  - `client/lib/perf.ts`（1）
  - `client/lib/runtime_log.ts`（3）
  - `client/lib/util.ts`（8）
  - `client/lib/wiki_link.ts`（2）
  - `client/logout_cleanup.ts`（4）
  - `client/logout_presence.ts`（2）
  - `client/media_document_viewer.ts`（4）
  - `client/navigator.ts`（2）
  - `client/realtime_events.ts`（4）
  - `client/sandbox/widget_sandbox_iframe.ts`（4）
  - `client/service_registry.ts`（3）
  - `client/space_lint.ts`（1）
  - `client/space_lua.ts`（2）
  - `client/space_style.ts`（4）
  - `client/style.ts`（2）
  - `client/styles/theme_variables.ts`（1）
  - `client/sync_recovery.ts`（1）
  - `client/test_media_dom.ts`（1）
  - `client/text_document_editor.ts`（3）
  - `client/tooling_cache.ts`（1）
  - `client/tooling_fetch.ts`（3）
  - `client/widget_cache.ts`（1）

## W-P1-09 P1 渲染与服务层

- 状态：待认领
- 范围：Markdown 渲染/解析、Service Worker 帮助/报错。
- 待翻：169 条（P1）；顺手复核 suspect：149 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批帮助文案与错误信息译文准确，不改含义、不改插值与格式；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P1-09 render-service" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p1-09-render-service`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 26 个文件，括号内为本批待翻条数）：
  - `client/markdown_parser/conflict_marker.ts`（1）
  - `client/markdown_parser/custom_syntax.ts`（3）
  - `client/markdown_parser/extended_task.ts`（3）
  - `client/markdown_parser/footnote.ts`（4）
  - `client/markdown_parser/html_block.ts`（4）
  - `client/markdown_parser/parser.ts`（15）
  - `client/markdown_parser/table_parser.ts`（1）
  - `client/markdown_renderer/compose.ts`（12）
  - `client/markdown_renderer/compose_client.ts`（1）
  - `client/markdown_renderer/compose_test_env.ts`（4）
  - `client/markdown_renderer/inline.ts`（6）
  - `client/markdown_renderer/inline_tags.ts`（4）
  - `client/markdown_renderer/justified_tables.ts`（2）
  - `client/markdown_renderer/markdown_render.ts`（13）
  - `client/markdown_renderer/result_render.ts`（3）
  - `client/markdown_renderer/sanitize_html.ts`（1）
  - `client/markdown_renderer/slots.ts`（3）
  - `client/markdown_renderer/summary.ts`（1）
  - `client/markdown_renderer/value_plan.ts`（3）
  - `client/service_worker.ts`（24）
  - `client/service_worker/byte_range.ts`（6）
  - `client/service_worker/dirty_queue.ts`（2）
  - `client/service_worker/logout.ts`（4）
  - `client/service_worker/proxy_router.ts`（22）
  - `client/service_worker/sync_engine.ts`（18）
  - `client/service_worker/util.ts`（9）

## W-P2-01 P2 索引插件

- 状态：待认领
- 范围：index 插件界面。
- 待翻：137 条（P2）；顺手复核 suspect：105 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批插件界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P2-01 index-plug" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p2-01-index-plug`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 30 个文件，括号内为本批待翻条数）：
  - `plugs/index/attribute.ts`（1）
  - `plugs/index/command.ts`（2）
  - `plugs/index/complete.ts`（2）
  - `plugs/index/constants.ts`（1）
  - `plugs/index/data_block.ts`（1）
  - `plugs/index/frontmatter.ts`（1）
  - `plugs/index/identity.ts`（4）
  - `plugs/index/index.bench.ts`（14）
  - `plugs/index/index_stats.ts`（4）
  - `plugs/index/indexer.ts`（1）
  - `plugs/index/invalidate.ts`（1）
  - `plugs/index/item.ts`（3）
  - `plugs/index/lint.ts`（8）
  - `plugs/index/object_api.ts`（15）
  - `plugs/index/object_edit.ts`（7）
  - `plugs/index/object_edit_data.ts`（1）
  - `plugs/index/object_edit_inline.ts`（7）
  - `plugs/index/object_edit_page.ts`（1）
  - `plugs/index/object_edit_table.ts`（3）
  - `plugs/index/page.ts`（3）
  - `plugs/index/paragraph.ts`（1）
  - `plugs/index/plug_api.ts`（3）
  - `plugs/index/queue.ts`（4）
  - `plugs/index/refactor.ts`（26）
  - `plugs/index/refactor_splice.ts`（1）
  - `plugs/index/refactor_yaml.ts`（1）
  - `plugs/index/relation.ts`（4）
  - `plugs/index/tags.ts`（2）
  - `plugs/index/task.ts`（11）
  - `plugs/index/xray.ts`（4）

## W-P2-02 P2 编辑器插件

- 状态：待认领
- 范围：editor/sync/emoji 及其他内置插件界面。
- 待翻：71 条（P2）；顺手复核 suspect：30 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批插件界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P2-02 editor-plug" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p2-02-editor-plug`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 17 个文件，括号内为本批待翻条数）：
  - `plugs/editor/comments.ts`（4）
  - `plugs/editor/complete.ts`（5）
  - `plugs/editor/document.ts`（3）
  - `plugs/editor/download.ts`（1）
  - `plugs/editor/editor.ts`（18）
  - `plugs/editor/lua.ts`（3）
  - `plugs/editor/navigate.ts`（11）
  - `plugs/editor/outline.ts`（1）
  - `plugs/editor/outline_ops.ts`（2）
  - `plugs/editor/page.ts`（7）
  - `plugs/editor/system.ts`（1）
  - `plugs/editor/text.ts`（3）
  - `plugs/editor/upload.ts`（4）
  - `plugs/editor/vim.ts`（1）
  - `plugs/emoji/build.ts`（2）
  - `plugs/emoji/emoji.ts`（1）
  - `plugs/sync/sync.ts`（4）

## W-P2-03 P2 对象图谱插件

- 状态：待认领
- 范围：object-graph 插件界面。
- 待翻：56 条（P2）；顺手复核 suspect：94 条（本批文件范围内）
- 前置依赖：PR #2（i18n 基础设施 + 清单）已合并。未合并前只能认领、不能动手翻译。
- 验收标准：本批插件界面无英文残留（专有名词、代码、URL、品牌名除外）；`npm run build`、`make check`、本批相关 vitest 通过；PR 的 CI 全绿。不改功能、不改界面布局，只换文案；不动服务端 Rust；不动空间数据。
- 认领：`python3 /root/ops/bin/claim.py GOXF/silverbullet "silverbullet zh P2-03 object-graph" --who <工具>/<账号> --eta <北京时间>`
- 分支：`goxf/zh-p2-03-object-graph`（一个分支一个 PR；已有负责人的 PR 不碰）
- 文件清单（共 9 个文件，括号内为本批待翻条数）：
  - `plugs/object-graph/src/graph_builder.ts`（1）
  - `plugs/object-graph/src/graph_html.ts`（1）
  - `plugs/object-graph/src/object_graph.ts`（5）
  - `plugs/object-graph/ui/canvas_theme.ts`（4）
  - `plugs/object-graph/ui/components/app.tsx`（2）
  - `plugs/object-graph/ui/components/graph_canvas.tsx`（12）
  - `plugs/object-graph/ui/components/header.tsx`（13）
  - `plugs/object-graph/ui/components/sidebar.tsx`（17）
  - `plugs/object-graph/ui/index.tsx`（1）
