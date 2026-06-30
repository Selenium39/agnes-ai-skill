# Agnes AI Media Skill

默认文档语言为英文；英文说明见 [README.md](README.md)。

这个 Codex skill 用于帮助代理使用 Agnes AI 的图片和视频生成 API。它覆盖文本生成图片、图片编辑、多图组合、文本生成视频、图片生成视频、多图视频、关键帧动画、异步视频任务轮询，以及常见请求错误排查。

## 文件内容

- `SKILL.md`：给 Codex 运行时使用的简洁流程说明。
- `references/agnes-media-api.md`：Agnes 媒体 API 的端点、请求体、响应字段、提示词和排错参考。
- `agents/openai.yaml`：Codex skill 列表使用的可选界面元数据。

## 主要能力

- 使用 `agnes-image-2.1-flash` 生成图片。
- 通过公开 URL 或 Data URI Base64 输入编辑、转换图片。
- 使用 `agnes-image-2.0-flash` 进行多图参考组合。
- 使用 `agnes-video-v2.0` 生成视频。
- 根据 `video_id` 轮询异步视频任务。
- 生成安全的 curl/HTTP 示例，不泄露真实 API Key。
- 排查 Agnes 图片和视频 API 的常见错误。

## 安装

把 `agnes-ai-media` 文件夹放到 Codex skills 目录，例如：

```bash
mkdir -p ~/.codex/skills
cp -R agnes-ai-media ~/.codex/skills/
```

然后可以显式调用：

```text
Use $agnes-ai-media to create a 5-second product video from this image.
```

## API Key

这个 skill 需要 Agnes AI API Key。推荐使用环境变量：

```bash
export AGNES_API_KEY="your_api_key_here"
```

不要把真实 API Key 提交到代码仓库，也不要写进公开示例。

## 参考文档

这个 skill 参考了 Agnes AI 官方文档：

- https://wiki.agnes-ai.com/en/docs/overview.md
- https://wiki.agnes-ai.com/en/docs/agnes-image-21-flash.md
- https://wiki.agnes-ai.com/en/docs/agnes-image-20-flash.md
- https://wiki.agnes-ai.com/en/docs/agnes-video-v20.md
- https://wiki.agnes-ai.com/en/docs/code.md
