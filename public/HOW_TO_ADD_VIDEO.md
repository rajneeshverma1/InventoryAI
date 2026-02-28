# 🎥 How to Add Your Background Video

## Step 1: Place Your Video File

Copy your video file to the `public` folder with one of these names:

- `background.mp4` (recommended)
- `background.webm` (optional alternative)

Path should be:

```
InventoryAI/
  └── public/
      └── background.mp4  <-- Place your video here
```

## Step 2: Video Requirements

### Recommended Specifications:

- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920x1080 (Full HD) or higher
- **Aspect Ratio**: 16:9
- **Duration**: 10-30 seconds (video will loop automatically)
- **Frame Rate**: 30fps or 60fps
- **File Size**: Under 10MB (compress for better loading)

### Tips for Best Results:

1. Use a subtle, slow-moving video (clouds, particles, abstract animations)
2. Avoid videos with fast movements that might distract from text
3. Consider using darker videos or videos with good contrast
4. Test on mobile devices for performance

## Step 3: Video Sources

If you don't have a video, you can get free stock videos from:

- Pexels Videos (https://www.pexels.com/videos/)
- Pixabay Videos (https://pixabay.com/videos/)
- Coverr (https://coverr.co/)

**Search terms**: "abstract dark", "particles", "cloud sunset", "dark gradient", "tech background"

## Step 4: Compress Your Video (Optional)

To optimize loading speed, compress your video using:

- HandBrake (free software)
- Online tools like CloudConvert
- FFmpeg command:
  ```bash
  ffmpeg -i input.mp4 -vcodec libx264 -crf 28 background.mp4
  ```

## What Happens Now?

The video is already integrated in your landing page:

- ✅ Auto-plays on page load
- ✅ Loops continuously
- ✅ Muted (no sound)
- ✅ Has a dark overlay for text readability
- ✅ Responsive and centered
- ✅ Fallback gradient if video not found

Just add the video file and refresh your browser!
