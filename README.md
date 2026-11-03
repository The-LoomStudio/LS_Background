# 官方背景资源包

本包由独立仓库追踪，主应用忽略此开发目录，图片不随主应用默认分发。

`official.backgrounds` 是独立的静态背景包，通过 Manifest 的 `contributes.backgrounds` 提供背景候选，`modules: []`，无需 Client Module 或代码授权。本包未列入发行包，不改变发行默认内容。

默认开发入口直接发现本地存在的此目录，并在设置的背景页提供图片候选；不需要复制到根目录 `extensions/`。Timeline 参与包不能声明静态背景；卡内安装也不会进入全局背景列表。

将 PNG、JPEG、WebP、GIF、SVG 或 AVIF 放入 `Assets/`，支持子目录。新增或调整图片后运行：

```sh
node official/extensions/backgrounds/prepare.mjs
```

脚本更新 `manifest.json` 中的 `contributes.backgrounds`；默认名称与描述取文件名。可以直接编辑 Manifest 中的 `name`、`description`，再次扫描会保留这些字段。文件路径决定稳定身份，重命名图片视为新资源。

`image` 为包内相对路径，可带 `./` 前缀，不能越界或包含 URL、query、hash。宿主以包的 `displayName` 显示来源。修改源码或增删图片后，需要服务重新发现或重启，没有文件级 HMR；发布新版本请更新 Manifest 的 `version`。

发现包不会自动替用户切换背景，也不将图片发布进 Media Asset Store；官方包不能通过扩展中心删除式卸载，可以取消当前背景选择。需要运行代码生成或管理候选时，扩展仍可使用 `ctx.backgrounds.register` 动态注册。

## 安装

在 Loom Studio 的扩展安装页选择 Git 仓库，填写 `https://github.com/The-LoomStudio/LS_Background.git`；也可从官方可选安装列表选择本包。安装后按需导入资源，运行模块需用户启用。
