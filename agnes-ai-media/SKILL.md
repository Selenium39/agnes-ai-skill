---
name: agnes-ai-media
description: Use Agnes AI media APIs for image and video generation workflows. Trigger when Codex needs to create, edit, transform, or compose images with Agnes Image models; generate text-to-video, image-to-video, multi-image video, or keyframe animation with Agnes Video; build curl/HTTP examples; troubleshoot Agnes image/video request payloads, model names, asynchronous video polling, response formats, or media generation parameters.
---

# Agnes AI Media

## Overview

Use Agnes AI's OpenAI-compatible media APIs to generate and edit images, compose images from references, and create videos from text, images, or keyframes.

Prefer the official documentation when the user asks for current pricing, model availability, or the latest parameter support. See `references/agnes-media-api.md` for endpoint details, payload patterns, response fields, and troubleshooting.

## Setup

Use the Agnes API key from the user or environment. Prefer `AGNES_API_KEY`; also accept an explicitly supplied key for one-off examples.

Base URLs:

- General OpenAI-compatible API base: `https://apihub.agnes-ai.com/v1`
- Image endpoint: `POST https://apihub.agnes-ai.com/v1/images/generations`
- Video task endpoint: `POST https://apihub.agnes-ai.com/v1/videos`
- Recommended video result endpoint: `GET https://apihub.agnes-ai.com/agnesapi?video_id=<VIDEO_ID>`

Always include:

```bash
-H "Authorization: Bearer $AGNES_API_KEY"
-H "Content-Type: application/json"
```

Never expose real API keys in files, examples, logs, screenshots, or public output.

## Workflow

1. Classify the request:
   - Image generation: text-to-image from a prompt.
   - Image editing or transformation: image-to-image from one input image.
   - Image composition: multi-image inputs, usually with `agnes-image-2.0-flash`.
   - Video generation: text-to-video, image-to-video, multi-image video, or keyframe animation with `agnes-video-v2.0`.
2. Confirm inputs:
   - For media URLs, make sure Agnes can fetch them without login, cookies, or private headers.
   - For private local images, convert to Data URI Base64 for image generation, or ask for/upload to a public HTTPS URL when the video API requires URL inputs.
   - For video, choose duration from `num_frames / frame_rate`; `num_frames` must be `<= 441` and match `8n + 1`.
3. Build a minimal valid payload before adding advanced parameters.
4. Use URL output by default when the user wants a shareable result. Use Base64 only when the user asks for embedded/local output or the integration needs it.
5. For generated URLs, download the media to the requested destination when the user asks for files.
6. For video tasks, poll until `status` is `completed` or `failed`; report progress and return/download `remixed_from_video_id` when completed.

## Image Requests

Default to `agnes-image-2.1-flash` for text-to-image and image-to-image because it is the newer image model and is optimized for high-information-density images. Use `agnes-image-2.0-flash` when the user specifically asks for 2.0 behavior or multi-image composition.

Image prompt structure:

```text
[Subject] + [Scene / Environment] + [Style] + [Lighting] + [Composition] + [Quality Requirements]
```

Editing prompt structure:

```text
[Change requirement] + [New style / scene] + [Elements to add or remove] + [Elements to preserve]
```

Important payload rules:

- Include `model`, `prompt`, and `size`.
- Put input images in `extra_body.image` first, matching the current Agnes examples. If the API returns a missing-image or invalid-shape error, retry with a top-level `image` array because some Agnes notes describe that compatibility shape.
- Put `response_format` inside `extra_body`; do not place it at the top level.
- Use `return_base64: true` for text-to-image Base64 output.
- Use `extra_body.response_format: "b64_json"` for image-to-image Base64 output.
- Do not pass `tags: ["img2img"]`.
- Use sizes such as `1024x768`, `1024x1024`, or `768x1024`; if errors mention dimensions, prefer multiples of 16.

## Video Requests

Use `agnes-video-v2.0` for all video workflows. The API is asynchronous:

1. Create a task with `POST /v1/videos`.
2. Capture `video_id` from the response.
3. Poll `GET /agnesapi?video_id=<VIDEO_ID>` until complete.
4. Use `remixed_from_video_id` as the final video URL when `status` is `completed`.

Recommended starting parameters:

- Standard landscape: `width: 1152`, `height: 768`, `num_frames: 121`, `frame_rate: 24`.
- About 3 seconds: `num_frames: 81`, `frame_rate: 24`.
- About 5 seconds: `num_frames: 121`, `frame_rate: 24`.
- About 10 seconds: `num_frames: 241`, `frame_rate: 24`.
- About 18 seconds: `num_frames: 441`, `frame_rate: 24`.

Use aspect ratios intentionally:

- `16:9` for landscape, YouTube, demos, and web content.
- `9:16` for mobile shorts and reels.
- `1:1` for feed-style square video.
- `4:3` and `3:4` for presentation or portrait-oriented formats.

Video prompt structure:

```text
[Subject] + [Action] + [Scene] + [Camera Movement] + [Lighting] + [Style]
```

For image-to-video, describe what should move and what should remain stable. For keyframes, describe the transition between frames and consistency constraints.

## Troubleshooting

Read `references/agnes-media-api.md` before diagnosing non-obvious errors. Common fixes:

- `400`: check JSON shape, required fields, `response_format` placement, video FPS/duration/resolution.
- `401`: check `Authorization: Bearer ...` and key validity.
- `402`: check balance or quota.
- `404`: check base URL, duplicated `/v1`, path, and model name.
- `413`: reduce payload size; prefer public image URLs over large Base64.
- `422`: check image URL accessibility, Base64 validity, seed/range constraints, and media dimensions.
- `429`: back off for at least one minute and reduce concurrency.
- `500`: check image dimensions are multiples of 16 and video dimensions are multiples of 64.
- `503`, `504`, `524`: retry later, reduce generation complexity, or use asynchronous polling for long tasks.

## References

- Read `references/agnes-media-api.md` for exact Agnes media API details, examples, response fields, and source links.
