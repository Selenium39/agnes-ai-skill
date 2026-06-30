# Agnes AI Media API Reference

This reference summarizes the Agnes AI documentation pages used to create the skill. Re-check the official docs before answering questions about current pricing, newly added models, or changed parameters.

Sources:

- Overview: https://wiki.agnes-ai.com/en/docs/overview.md
- Quickstart: https://wiki.agnes-ai.com/en/docs/quickstart.md
- Image 2.0: https://wiki.agnes-ai.com/en/docs/agnes-image-20-flash.md
- Image 2.1: https://wiki.agnes-ai.com/en/docs/agnes-image-21-flash.md
- Video V2.0: https://wiki.agnes-ai.com/en/docs/agnes-video-v20.md
- Common errors: https://wiki.agnes-ai.com/en/docs/code.md

## Authentication

Send requests with:

```bash
-H "Authorization: Bearer $AGNES_API_KEY"
-H "Content-Type: application/json"
```

Use placeholders such as `YOUR_API_KEY` in public examples. Do not hard-code real keys.

## Image Models

Use `POST https://apihub.agnes-ai.com/v1/images/generations`.

Models:

- `agnes-image-2.1-flash`: default for text-to-image and image-to-image. Better for complex, high-information-density images and preserving composition during transformations.
- `agnes-image-2.0-flash`: supports text-to-image, image-to-image, and multi-image composition.

Required fields:

- `model`
- `prompt`
- `size`, such as `1024x768`, `1024x1024`, or `768x1024`

Image inputs:

- Current Agnes examples place input images in `extra_body.image`.
- Some Agnes notes describe image-to-image inputs as a top-level `image` array. Start with `extra_body.image` because it matches the published request examples; if the API rejects the shape or reports a missing image, retry with top-level `image`.
- Public HTTPS URLs are preferred.
- Data URI Base64 is supported for image-to-image, for example `data:image/png;base64,BASE64_HERE`.

Response format rules:

- Put `response_format` inside `extra_body`.
- Use `extra_body.response_format: "url"` for `data[0].url`.
- Use `return_base64: true` for text-to-image Base64 output.
- Use `extra_body.response_format: "b64_json"` for image-to-image Base64 output.
- Do not put `response_format` at the top level.
- Do not pass `tags: ["img2img"]`.

### Text-to-Image URL Output

```bash
curl https://apihub.agnes-ai.com/v1/images/generations \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-image-2.1-flash",
    "prompt": "A luminous floating city above a misty canyon at sunrise, cinematic realism",
    "size": "1024x768",
    "extra_body": {
      "response_format": "url"
    }
  }'
```

Result URL path: `data[0].url`.

### Text-to-Image Base64 Output

```bash
curl https://apihub.agnes-ai.com/v1/images/generations \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-image-2.1-flash",
    "prompt": "A clean product photo of a glass cube on a white studio background, soft shadows, high detail",
    "size": "1024x768",
    "return_base64": true
  }'
```

Base64 path: `data[0].b64_json`.

### Image-to-Image URL Output

```bash
curl https://apihub.agnes-ai.com/v1/images/generations \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-image-2.1-flash",
    "prompt": "Transform the scene into a rain-soaked cyberpunk night with neon reflections while preserving the original composition",
    "size": "1024x768",
    "extra_body": {
      "image": ["https://example.com/input-image.png"],
      "response_format": "url"
    }
  }'
```

### Multi-Image Composition

Use `agnes-image-2.0-flash` if the task explicitly requires multi-image composition:

```bash
curl https://apihub.agnes-ai.com/v1/images/generations \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-image-2.0-flash",
    "prompt": "Combine the two characters into an intense fantasy battle scene, dynamic lighting, detailed background, cinematic composition",
    "size": "1024x768",
    "extra_body": {
      "image": [
        "https://example.com/character-1.png",
        "https://example.com/character-2.png"
      ],
      "response_format": "url"
    }
  }'
```

## Video Model

Use `agnes-video-v2.0`.

Create task endpoint:

```text
POST https://apihub.agnes-ai.com/v1/videos
```

Recommended result endpoint:

```text
GET https://apihub.agnes-ai.com/agnesapi?video_id=<VIDEO_ID>
```

Legacy result endpoint:

```text
GET https://apihub.agnes-ai.com/v1/videos/<TASK_ID>
```

Create task parameters:

- `model`: required, `agnes-video-v2.0`.
- `prompt`: required.
- `image`: optional string or array for image-to-video.
- `height`: optional, default documented as `768`.
- `width`: optional, default documented as `1152`.
- `num_frames`: optional, must be `<= 441` and follow `8n + 1`.
- `frame_rate`: optional, `1` to `60`.
- `num_inference_steps`: optional.
- `seed`: optional.
- `negative_prompt`: optional.
- `extra_body.image`: optional array for multi-image video or keyframes.
- `extra_body.mode`: optional, e.g. `keyframes`.

Duration formula:

```text
seconds = num_frames / frame_rate
```

Common settings:

| Target | Recommended values |
| --- | --- |
| About 3 seconds | `num_frames: 81`, `frame_rate: 24` |
| About 5 seconds | `num_frames: 121`, `frame_rate: 24` |
| About 10 seconds | `num_frames: 241`, `frame_rate: 24` |
| About 18 seconds | `num_frames: 441`, `frame_rate: 24` |

Agnes standardizes video requests to supported resolution tiers (`480p`, `720p`, `1080p`) and aspect ratios (`16:9`, `9:16`, `1:1`, `4:3`, `3:4`). Refer to returned `size` and `seconds` for actual generated values.

### Text-to-Video

```bash
curl -X POST https://apihub.agnes-ai.com/v1/videos \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-video-v2.0",
    "prompt": "A cinematic shot of a cat walking on the beach at sunset, soft ocean waves, warm golden lighting, realistic motion",
    "height": 768,
    "width": 1152,
    "num_frames": 121,
    "frame_rate": 24
  }'
```

### Image-to-Video

```bash
curl -X POST https://apihub.agnes-ai.com/v1/videos \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-video-v2.0",
    "prompt": "The woman slowly turns around and looks back at the camera, natural facial expression, cinematic camera movement",
    "image": "https://example.com/image.png",
    "num_frames": 121,
    "frame_rate": 24
  }'
```

### Multi-Image Video

```bash
curl -X POST https://apihub.agnes-ai.com/v1/videos \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-video-v2.0",
    "prompt": "Create a smooth transformation scene between the two reference images, cinematic lighting, consistent character identity, natural motion",
    "extra_body": {
      "image": [
        "https://example.com/image1.png",
        "https://example.com/image2.png"
      ]
    },
    "num_frames": 121,
    "frame_rate": 24
  }'
```

### Keyframe Animation

```bash
curl -X POST https://apihub.agnes-ai.com/v1/videos \
  -H "Authorization: Bearer $AGNES_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "agnes-video-v2.0",
    "prompt": "Generate a smooth cinematic transition between the keyframes, maintaining visual consistency and natural camera movement",
    "extra_body": {
      "image": [
        "https://example.com/keyframe1.png",
        "https://example.com/keyframe2.png"
      ],
      "mode": "keyframes"
    },
    "num_frames": 121,
    "frame_rate": 24
  }'
```

### Create Task Response

```json
{
  "id": "task_YOUR_TASK_ID",
  "task_id": "task_YOUR_TASK_ID",
  "video_id": "video_YOUR_VIDEO_ID",
  "object": "video",
  "model": "agnes-video-v2.0",
  "status": "queued",
  "progress": 0,
  "created_at": 1780457477,
  "seconds": "10.0",
  "size": "1280x768"
}
```

### Poll Result

```bash
curl --location --request GET "https://apihub.agnes-ai.com/agnesapi?video_id=<VIDEO_ID>" \
  --header "Authorization: Bearer $AGNES_API_KEY"
```

Optionally include `model_name=agnes-video-v2.0` when retrieving upstream raw IDs or non-default models.

Completed result path:

```text
remixed_from_video_id
```

Statuses:

- `queued`
- `in_progress`
- `completed`
- `failed`

## Prompting

Image:

```text
[Subject] + [Scene / Environment] + [Style] + [Lighting] + [Composition] + [Quality Requirements]
```

Image editing:

```text
[Change requirement] + [New style / scene] + [Elements to add or remove] + [Elements to preserve]
```

Video:

```text
[Subject] + [Action] + [Scene] + [Camera Movement] + [Lighting] + [Style]
```

Image-to-video:

```text
[Desired motion] + [Scene dynamics] + [Elements to keep stable] + [Style / camera / lighting]
```

Keyframes:

```text
[Start-to-end relationship] + [Transition pacing] + [Identity/style consistency] + [Camera and motion constraints]
```

## Error Handling

Common fixes:

- `400`: validate JSON, required parameters, prompt length, third-party tool formatting, FPS, duration, resolution, and aspect ratio.
- `401`: check API key validity and `Authorization` header.
- `402`: check account balance, token plan, or quota.
- `403`: verify model access, account permission, network restrictions, and subscription status.
- `404`: check API address, path, duplicated `/v1`, and model name.
- `405`: use the documented HTTP method.
- `408`, `499`, `504`, `524`: increase timeout, retry, simplify the request, or use async polling.
- `409`: avoid duplicate task submission and check existing task status.
- `413`: reduce request body size; for images, prefer public URLs over large Base64 payloads.
- `415`: check `Content-Type` and file format; common image formats include PNG, JPG, JPEG, and WEBP.
- `422`: check parameter ranges, accessible image URLs, valid Base64, seed, dimensions, FPS, and aspect ratio.
- `429`: reduce request rate and concurrency; wait at least one minute before retrying.
- `500`: check request parameters; image dimensions should be multiples of 16, video dimensions multiples of 64.
- `502`, `520`, `522`: retry, check network, DNS, and proxy configuration.
- `503`: verify model name, routing/fallback settings, and service availability.
