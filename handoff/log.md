# 历史流水（只增）

## 2026-12-01 北京 项目创建
- 登记：服务器 /root/ops/projects.md 加一行 SilverBullet
- Fork：silverbulletmd/silverbullet → GOXF/silverbullet（公开，main 分支，fork 点 764107e）
- 克隆到云电脑；构建验证：npm ci + npm run build 通过（退出码 0）
- 通用技能已装（见 ~/workspace/skills-src/INSTALL-LOG.md）
- 认领：GOXF_silverbullet__silverbullet-汉化.txt（预计 2026-12-01 16:30 北京）

## 2026-12-01 北京 PR #2 合并 + P0-01 开工
- 用户批 PR #2（18:52），授权启用 CI、合后开 P0-01 空 PR
- fork 的 Actions 经 API 启用（PUT actions/permissions，需 JSON 布尔值；--raw-field/-f 发字符串会 422），5 个 workflow 注册
- 空提交 324892c 触发 CI；两轮 CI 全绿（config、test-frontend、test-rust、test-e2e 17m50s/17m56s、test-e2e-release；build、docker、docker-website、release 条件跳过）
- PR #2 转 ready for review 后以 merge commit 合并（39aa24d，19:15 北京）；PR #1 随之自动合并关闭
- P0-01 空草稿 PR #3 已开（分支 goxf/zh-p0-01-command-palette，空提交占位）；占位锁 GOXF_silverbullet__p0-01-command-palette.txt 已释放
