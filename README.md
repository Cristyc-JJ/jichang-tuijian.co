# jichang-tuijian.co

中文机场、VPN 加速器推荐与教程站，使用 Astro 构建。

## 本地运行

PowerShell 执行策略会拦截 `npm.ps1`，请使用 `.cmd`：

```powershell
npm.cmd install
npm.cmd run dev
```

生产检查：

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

## 内容边界

- 服务名称和联盟入口来自站点所有者提供的清单。
- 未提供价格、节点、速度、稳定性、退款和流媒体数据时，页面标记为“尚未验证”。
- 榜单顺序是编辑展示顺序，不冒充同条件实测排名。
- 外部服务按钮统一使用 `rel="sponsored nofollow noopener"`。

## 待上线配置

- 补充真实联系邮箱和运营主体。
- 使用真实测试数据替换“尚未验证”字段。
- 安装依赖后运行 Astro 类型检查、生产构建和 Playwright 三视口验收。
