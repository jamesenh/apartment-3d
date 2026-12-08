# 爱情公寓 3D 复刻（3601 与 3602 · 第四版房间精修）

基于 **Three.js (r180)** 与 WebGL 构建的《爱情公寓》3601 / 3602 双套间交互式三维场景，支持 6 个主视图、14 个房间特写机位、IP246 手绘户型底图半透明叠图、第一人称 `WASD` 自由漫游以及一键导出 `.glb` 模型。

- 线上地址：https://1fcfddc21ec8.jamesenh.online/

## 目录结构

```text
.
├── index.html                        # 入口页面（精简可读版）
├── package.json                      # 项目依赖（three@0.180.0 + vite）
├── vite.config.js                    # Vite 构建配置（输出到 dist/，适配 Cloudflare Pages）
├── public/
│   └── assets/
│       └── ip246-floorplan.jpg       # IP246 民间手绘原始户型底图
├── src/
│   ├── main.js                       # 渲染器、灯光、相机机位、IP246 对图、WASD 漫游与 GLB 导出
│   ├── style.css                     # 页面样式
│   ├── suite3601Base.js              # 3601 基础几何体结构
│   ├── suite3601.js                  # 3601 第四版房间精修（客厅、折角厨房、壁龛、卧室等）
│   ├── suite3602.js                  # 3602 第四版房间精修（砖红客厅、黑白格餐厨、关谷画室等）
│   └── sharedStructures.js           # 公共楼梯、共用过厅、L 形转角阳台与平面标注
├── deployed-snapshot/
│   └── index.html                    # 从 Cloudflare 线上完整保存的单文件离线版（已去除 CF 注入脚本）
├── references/
│   └── 爱情公寓-建模参考-2026-12-06/  # Google Drive 同步的建模参考图集与预览页
└── images/                           # 公众号文章封面、网站截图与原剧对照剧照
```

## 本地开发与构建

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 生产构建（产物输出至 dist/，可直接部署到 Cloudflare Pages）
npm run build

# 本地预览生产构建
npm run preview
```

## 部署到 Cloudflare Pages

使用 Wrangler CLI 直接发布 `dist/` 目录即可：

```bash
npx wrangler pages deploy dist
```
