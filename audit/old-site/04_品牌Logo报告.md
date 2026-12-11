# 04｜品牌 Logo 本地化与规范报告

- **更新日期**：2026-12-11
- **本地目录**：`public/images/brands/`
- **活跃品牌 Logo 完成数**：**12 / 12**（全部本地化为 `.webp`）
- **历史归档品牌 Logo**：**3 / 3**（已本地化保存，消除外链依赖）

## 1. Logo 资源清单

| 序号 | 品牌 | 本地路径 | 文件大小 (Bytes) | ALT 属性规范 | 备用方案 |
|---|---|---|---:|---|---|
| 01 | 边缘节点 EdgeNova | `/images/brands/edgenova.webp` | 3,186 | `边缘节点 EdgeNova Logo` | 文字标识 `ED` |
| 02 | 极连云 | `/images/brands/jilianyun.webp` | 2,420 | `极连云 Logo` | 文字标识 `JI` |
| 03 | 光年梯 | `/images/brands/guangnianti.webp` | 4,136 | `光年梯 Logo` | 文字标识 `LI` |
| 04 | 速界 | `/images/brands/speedworld.webp` | 1,706 | `速界 Logo` | 文字标识 `SP` |
| 05 | 快狸 | `/images/brands/kuaili.webp` | 7,112 | `快狸 Logo` | 文字标识 `KU` |
| 06 | 可信云 | `/images/brands/kexinyun.webp` | 4,264 | `可信云 Logo` | 文字标识 `KO` |
| 07 | 云界线 | `/images/brands/yunjiexian.webp` | 8,702 | `云界线 Logo` | 文字标识 `YU` |
| 08 | 大佬云 | `/images/brands/dalaoyun.webp` | 7,980 | `大佬云 Logo` | 文字标识 `DA` |
| 09 | 环球梯 | `/images/brands/huanqiuti.webp` | 5,228 | `环球梯 Logo` | 文字标识 `HU` |
| 10 | 闪电鼠 | `/images/brands/shandianshu.webp` | 5,382 | `闪电鼠 Logo` | 文字标识 `SH` |
| 11 | 榴莲云 | `/images/brands/liulianyun.webp` | 8,320 | `榴莲云 Logo` | 文字标识 `LI` |
| 12 | 神行加速 | `/images/brands/shenxingjiasu.webp` | 8,340 | `神行加速 Logo` | 文字标识 `SH` |
| 归档 | 瞬云 | `/images/brands/shunyun.png` | 110,803 | `瞬云 Logo` | 文字标识 `SH` |
| 归档 | 云图 | `/images/brands/yuntu.png` | 54,875 | `云图 Logo` | 文字标识 `YU` |
| 归档 | 鲲鹏加速 | `/images/brands/kunpengjiasu.svg` | 493 | `鲲鹏加速 Logo` | 文字标识 `KU` |

## 2. 展示规范检查

- **比例与尺寸**：卡片与详情页统一使用正方形容器 + `object-fit: contain`，避免拉伸变形。
- **防盗链与加载**：全部由原 `jichangjiance.net` / `jichangcloud.co` 外链迁移至本地 `public/images/brands/`，Playwright 实测所有 Logo 图片均正常加载（`naturalWidth > 0`）。
- **无冒用与伪造**：12 枚主品牌 WebP 与参考站 `fanqiangjichang.cc` / `jichangssr.vip` 核对一致。
