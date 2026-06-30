# Agnes AI Media Skill

Default language: English. Chinese documentation is available in [README.zh-CN.md](README.zh-CN.md).

This Codex skill helps agents use Agnes AI's image and video generation APIs. It covers text-to-image, image-to-image, multi-image composition, text-to-video, image-to-video, multi-image video, keyframe animation, asynchronous video polling, and common request troubleshooting.

## Contents

- `SKILL.md`: concise runtime instructions for Codex.
- `references/agnes-media-api.md`: Agnes media API endpoint, payload, response, prompt, and troubleshooting reference.
- `agents/openai.yaml`: optional UI metadata for Codex skill lists.

## Main Capabilities

- Generate images with `agnes-image-2.1-flash`.
- Edit or transform images from public URLs or Data URI Base64 input.
- Compose multiple image references with `agnes-image-2.0-flash`.
- Generate videos with `agnes-video-v2.0`.
- Poll asynchronous video tasks by `video_id`.
- Build safe curl/HTTP examples without exposing real API keys.
- Diagnose common Agnes image/video API errors.

## Installation

Place the `agnes-ai-media` folder in a Codex skills directory, for example:

```bash
mkdir -p ~/.codex/skills
cp -R agnes-ai-media ~/.codex/skills/
```

Then invoke it explicitly:

```text
Use $agnes-ai-media to create a 5-second product video from this image.
```

## API Key

The skill expects an Agnes AI API key. Prefer using an environment variable:

```bash
export AGNES_API_KEY="your_api_key_here"
```

Never commit real API keys or include them in public examples.

## Source Documentation

The skill was built from Agnes AI documentation:

- https://wiki.agnes-ai.com/en/docs/overview.md
- https://wiki.agnes-ai.com/en/docs/agnes-image-21-flash.md
- https://wiki.agnes-ai.com/en/docs/agnes-image-20-flash.md
- https://wiki.agnes-ai.com/en/docs/agnes-video-v20.md
- https://wiki.agnes-ai.com/en/docs/code.md
