# AGENTS.md — Doc

VitePress 文档站，服务 `doc.horatio.cn`；全站内容就是根目录 `.md`。推送 `main` 由自托管 Actions 构建并把 `dist/` rsync 到线上。

## 命令

- 安装依赖：`npm install`
- 本地预览：`npm run dev`
- 构建与校验：`npm run build` → `dist/`；CI 检查 `dist/index.html` 存在
- 无独立测试/lint；`npm run build` 是唯一门禁。不要跑不存在的 `npm run count`

## 硬约束

- 不在 `.vitepress/config.ts` 的 `sidebar` 里的页面不可达；增删页面同批改 `sidebar`。
- `privacy.md` 与 `terms.md` 必须与真实产品行为一致（两个日记、auth、奇奇岛、tio.fyi），相关产品变更同批更新并更新 `**生效日期：**`。
- 写 API 错误段前先用 curl 拿真实状态码与响应体。
- `public/` 下 7 个图标文件是 Homepage 同一套的副本，不自绘；Homepage 更新后重新复制并提交。
- 禁止：手改或提交 `dist/`；把 `emptyOutDir` 改回 `true`（保持 `false` 稳定 mtime）；重新开启站内搜索（为构建确定性已关闭）；把面板管理的文件（`.user.ini`、`.htaccess`、`.well-known/`）放进仓库。
- 先问：改 `.github/workflows/deploy.yml` 或 `vite.build`；vitepress/vite 升大版本；重新开启搜索；大改 `tool/*.md` 的固定章节结构（先照现有页面）。

## 验证

- `npm run build` 退出 0 且 `dist/index.html` 存在；增删页面时 `sidebar` 已同步；法务文案的 `**生效日期：**` 已更新。未运行的检查注明。
