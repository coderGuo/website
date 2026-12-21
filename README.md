# 远风科技 · 风机叶片服务

基于 coderGuo/website 的 master 版本 `99a41f5` 改版。沿用 Vue 3、Vite 6、GSAP 和 ScrollTrigger，提供中英文切换、独立风轮动画、四项服务、交互式叶片结构图、风场场景和项目需求单。网站为纯前端，默认不向服务器传送表单数据。

## 在本地运行

使用 Node.js 22 或 24 及 npm，在含 package.json 的目录执行以下命令。

```sh
npm ci
npm run dev
```

- `npm run build` 将静态站点输出到 `dist/`，可放在域名根目录或子目录。
- `npm run preview` 在构建后检查生产版本。
- `npm run check` 重新构建，运行需求单单元测试和五组 DOM 交互测试。测试模拟尺寸和动态偏好，不能检查浏览器的实际绘制效果。
- 压缩包内如有 `offline.html`，双击可离线查看打包时的版本。重新构建请以 `dist/` 为准。

## 合入现有仓库

源码包在 `website/` 下保留了原仓库的入口和目录结构。建议从自己的最新分支切出改版分支，检查与原文件的差异，并合入源代码、依赖清单、锁文件、公共资源、测试和文档。无需把离线预览、构建产物或依赖目录放入版本库。原有未使用的图片可以先保留。任意后续改动如涉及相同文件，应先比对再合入。

## 上线前核对

1. 品牌沿用原型的“远风科技”和英文标识。请核实正式名称、服务范围及文案。品牌配置在 `src/site.js`，同时检查 `index.html` 与页面标题。
2. 把 `.env.example` 复制为 `.env.local`，填写正式对外邮箱 `VITE_CONTACT_EMAIL` 并重新构建。空值或示例地址会隐藏发信入口。配置后，访客在自己的邮件应用中确认发送。页面没有服务器收件、自动发信或线索存储功能。前端环境变量对访客可见，勿填密钥。
3. 首页数字按页面列出的服务、环境、流程计算。只在有已核实的经营数据时填写 `site.metrics`。建议使用 3 项短数值，每项格式是 `{value: 整数, unit: [中文单位, 英文单位], label: [中文名, 英文名]}`。
4. “应用场景”介绍两类典型环境，配图由 AI 生成，不代表项目实拍。使用正式客户案例时，先取得图文授权，按下文配置。叶片结构图只用于介绍检查部位。
5. 检查手机竖屏、横屏、键盘导航和系统的“减少动态效果”。窄屏、低矮窗口及减少动态效果时，四项服务改为自然纵向排列。

## 文件分工

| 路径 | 维护内容 |
| --- | --- |
| src/App.vue、src/style.css | 页面顺序、全局版式、首屏及滚动动画 |
| src/components/HeaderBar.vue、Brand.vue | 双语导航、折叠菜单与图形标志 |
| src/components/WindScene.vue | 风机图形、风轮旋转、海面高光和暂停控制 |
| src/components/Solutions.vue | 滚动切换、鼠标选择、键盘导航、移动端图文 |
| src/components/Technology.vue | 结构示意图与对应的检测说明 |
| src/components/Applications.vue | 场景切换、手势、场景相关的咨询 |
| src/components/Enquiry.vue、src/brief.js | 需求单、复制、下载及邮件草稿 |
| src/content.js、src/site.js | 双语内容、资料配置与图片引用 |

中英文内容用 `[中文, 英文]` 保存。接入获准展示的案例时，在 `src/site.js` 导入自有图片，参考 `src/content.js` 中的 `scenarios` 填写 `site.projects`。每条包含唯一 `id`、`image`、`focus`、关联服务的零基索引 `service`、双语 `title`、`alt`、`text`，以及由双语短句组成的 `actions`。列表非空时导航和标题自动切换为“项目案例”。

中文字体根据页面所用字形从 Noto Sans SC 可变字体中提取，并重命名为 YF Sans。新增字符由系统字体补齐。西文字体为本地 Manrope。两者的 SIL OFL 授权文本在 `public/` 中。
