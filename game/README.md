# Last Exit · 游戏接入说明

游戏名称：**Last Exit**（第一人称射击，击退五波敌人并撤离）。

## ⚠️ 当前收到的文件是 Windows 桌面版（无法在线运行）

你上传的「游戏试玩包.zip」解压后是 **Windows 可执行版**（`LastExit.exe` + `UnityPlayer.dll` + `LastExit_Data/` 等），
只能在 Windows 电脑上双击运行，**无法直接嵌入网页或部署到 GitHub Pages 在线游玩**。

## 要让游戏在网页上在线运行，需要 WebGL 版本

请在 Unity 中重新导出 **WebGL** 平台构建：

1. Unity 打开原工程，`File → Build Settings`。
2. 平台切换到 **WebGL**（若未安装该模块，用 Unity Hub 补装 WebGL Build Support）。
3. 点击 `Build`，输出到一个新文件夹。
4. 把构建产物（`index.html` + `Build/` + `TemplateData/`）打包发给我。

> 备注：WebGL 构建产物体积通常较大，发送前可先压缩成 zip。

## 备选方案：录屏演示视频

如果不想（或无法）导出 WebGL，也可以录制一段 1–2 分钟的**游戏试玩演示视频**（录屏 + 说明操作）发给我，
我把它作为「作品成品演示」嵌入网站，同样满足课程「在线可播放」的要求。

## 接入方式（拿到 WebGL 后）

把 WebGL 构建产物放到本 `game/` 目录，我会把作品区的占位内容替换为
指向 `game/index.html` 的 `<iframe>`，实现网页内直接游玩。
