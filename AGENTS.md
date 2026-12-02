# AGENTS.md — Doc

VitePress 文档站，服务 `doc.horatio.cn`；全站就是根目录的 `.md` 文件。推送 `main` 由自托管 Actions 构建，再把 `dist/` rsync 到线上站点根目录——改文档即部署。

## 命令

| 用途 | 命令 |
| --- | --- |
| 安装依赖 | `npm install` |
| 本地预览 | `npm run dev` |
| 构建与校验 | `npm run build` → `dist/`；CI 检查 = `dist/index.html` 存在 |
| 单个测试与 lint | 无——`npm run build` 是唯一门禁 |

不要跑 `npm run count`（`scripts/count.ts` 不存在）。依赖报错先 `npm install` 再判断构建结果。

## 领域规则

- 不在 `.vitepress/config.ts` 的 `sidebar` 里的页面无法到达。
- `privacy.md` 与 `terms.md` 必须与真实产品行为一致（两个日记、auth、奇奇岛、tio.fyi），两边同改并更新 `**生效日期：**`。
- 写 API 错误段前先用 curl 拿到真实状态码与响应体。
- `public/` 下 7 个图标文件是 Homepage 同一套的副本，不自绘；Homepage 更新后重新复制并提交。

## 边界

### 始终

- 增删页面同批改 `sidebar`。

### 先问

- 改 `.github/workflows/deploy.yml` 或 `vite.build`，vitepress/vite 升大版本，或重新开启站内搜索（为构建确定性而关）。
- 大改 `tool/*.md` 页面的固定章节结构——先照现有页面做。

### 禁止

- 手改或提交 `dist/`，只改 `.md`。
- 把 `emptyOutDir` 改回 `true`（保持 `false` 稳定 mtime）。
- 再把 `search` 配置加回来。
- 把面板管理的文件（`.user.ini`、`.htaccess`、`.well-known/`）放进仓库——它们被 rsync 排除。

## 完成标准

- `npm run build` 退出 0，且 `dist/index.html` 存在。
- 增删页面时 `sidebar` 已同步。
- 法务文案改动后 `**生效日期：**` 已更新。
