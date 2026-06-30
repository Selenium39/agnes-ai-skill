# Agnes AI Skill

默认文档语言为英文；英文说明见 [README.md](README.md)。

这个 npm 包用于分发 `agnes-ai-media` Codex skill，帮助 Codex 使用 Agnes AI 的图片和视频生成能力。

## 安装

直接安装到 Codex skills 目录：

```bash
npx agnes-ai-skill
```

安装到自定义 skills 目录：

```bash
npx agnes-ai-skill --path /path/to/skills
```

也可以手动把包内的 `agnes-ai-media` 文件夹复制到 `~/.codex/skills`。

## 使用

在 Codex 中调用：

```text
Use $agnes-ai-media to create a 5-second product video from this image.
```

这个 skill 覆盖：

- 使用 `agnes-image-2.1-flash` 生成图片。
- 通过公开 URL 或 Data URI Base64 输入编辑、转换图片。
- 使用 `agnes-image-2.0-flash` 进行多图组合。
- 使用 `agnes-video-v2.0` 生成视频。
- 根据 `video_id` 轮询异步视频任务。
- 生成安全的 curl/HTTP 示例，并排查 Agnes 媒体 API 常见错误。

## API Key

这个 skill 需要 Agnes AI API Key。推荐使用环境变量：

```bash
export AGNES_API_KEY="your_api_key_here"
```

不要把真实 API Key 提交到仓库，也不要写进公开示例。

## Skill 文件

- [agnes-ai-media/SKILL.md](agnes-ai-media/SKILL.md)：Codex 运行时说明。
- [agnes-ai-media/references/agnes-media-api.md](agnes-ai-media/references/agnes-media-api.md)：API 细节和示例。
- [agnes-ai-media/README.md](agnes-ai-media/README.md)：skill 级英文 README。
- [agnes-ai-media/README.zh-CN.md](agnes-ai-media/README.zh-CN.md)：skill 级中文 README。
