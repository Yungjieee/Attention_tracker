# Attention Tracker - Next.js Demo

A standalone Next.js demo application showing how to implement real-time attention tracking using **TensorFlow.js** and **MediaPipe Face Detection**.

This demo shows the attention tracker working in a browser before you integrate it into your actual quiz application.

## Features

- Real-time face detection using TensorFlow.js + MediaPipe
- Webcam access and video preview
- FOCUSED/DISTRACTED status detection
- Visual feedback with bounding boxes and keypoints
- Status change logging
- Ready-to-use React component
- TypeScript support

## Prerequisites

- Node.js 18+ installed
- Webcam access
- Modern browser (Chrome, Firefox, Edge)

## Quick Start

### 1. Install Dependencies

Navigate to the demo folder and install packages:

```bash
cd nextjs-demo
npm install
```

This will install:
- Next.js 14
- React 18
- TensorFlow.js models
- MediaPipe Face Detection
- TypeScript

### 2. Run the Development Server

```bash
npm run dev
```

### 3. Open in Browser

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Allow Camera Access

When prompted, click "Allow" to grant camera permissions.

### 5. Test the Tracker

- **Look at the screen** → Status shows "FOCUSED" (green)
- **Look away or leave frame** → After 2 seconds, status shows "DISTRACTED" (red)
- See the status change log at the bottom

## How It Works

### Face Detection

The app uses TensorFlow.js with MediaPipe Face Detection model:

1. **Loads the model** when component mounts
2. **Accesses webcam** using browser's MediaStream API
3. **Runs detection** continuously (30+ fps)
4. **Tracks face presence** and calculates distraction time
5. **Updates status** based on face detection

### Attention Logic

```
Face Detected → Reset distraction timer → Status: FOCUSED
No Face for 2+ seconds → Status: DISTRACTED
```

## Component API

### AttentionTracker Props

```typescript
interface AttentionTrackerProps {
  onStatusChange?: (status: 'FOCUSED' | 'DISTRACTED') => void;
  distractionThreshold?: number; // seconds (default: 2)
  showPreview?: boolean; // show webcam preview (default: true)
}
```

### Usage Example

```tsx
import AttentionTracker from '@/components/AttentionTracker';

export default function QuizPage() {
  const handleStatusChange = (status) => {
    console.log('Status:', status);
    // Send to your backend API
    // Update quiz state
  };

  return (
    <AttentionTracker
      onStatusChange={handleStatusChange}
      distractionThreshold={2}
      showPreview={true}
    />
  );
}
```

## Integrating into Your Project

### Option 1: Copy the Component

1. Copy `components/AttentionTracker.tsx` to your Next.js project
2. Install dependencies:
   ```bash
   npm install @tensorflow-models/face-detection @tensorflow/tfjs-core @tensorflow/tfjs-converter @tensorflow/tfjs-backend-webgl @mediapipe/face_detection
   ```
3. Import and use in your quiz page

### Option 2: Customize for Quiz Layout

For a quiz with side-by-side layout:

```tsx
<div className="quiz-layout">
  <div className="quiz-content">
    {/* Your quiz questions */}
  </div>

  <div className="attention-sidebar">
    <AttentionTracker
      onStatusChange={logAttention}
      showPreview={true}
    />
  </div>
</div>
```

### Option 3: Small Corner Preview

For a floating preview in the corner:

```css
.attention-tracker {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 300px;
  z-index: 1000;
}
```

## File Structure

```
nextjs-demo/
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Demo page
├── components/
│   └── AttentionTracker.tsx # Main component
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── next.config.js          # Next.js config
└── README.md               # This file
```

## Key Technologies

- **Next.js 14** - React framework with App Router
- **TensorFlow.js** - Machine learning in the browser
- **MediaPipe Face Detection** - Google's face detection model
- **TypeScript** - Type safety
- **Canvas API** - Drawing detections

## Customization

### Change Distraction Threshold

```tsx
<AttentionTracker distractionThreshold={5} /> // 5 seconds instead of 2
```

### Hide Webcam Preview

```tsx
<AttentionTracker showPreview={false} /> // Detection still works, no video shown
```

### Custom Styling

Edit the `styles` object in `AttentionTracker.tsx` to match your app's design.

## Troubleshooting

### Camera Not Working

- Check browser permissions
- Make sure you're on HTTPS or localhost
- Try a different browser
- Check if another app is using the camera

### Model Loading Error

- Check your internet connection (model downloads on first load)
- Clear browser cache
- Check browser console for errors

### Performance Issues

- Close other tabs using the camera
- Reduce detection frequency (modify requestAnimationFrame)
- Use a more powerful device

## Next Steps

1. **Test the demo** - Make sure everything works
2. **Understand the code** - Read through AttentionTracker.tsx
3. **Customize** - Adjust styling and behavior
4. **Integrate** - Copy into your quiz app
5. **Add backend** - Send attention data to your database

## Additional Features You Can Add

- **Attention score** - Calculate percentage of time focused
- **Warnings** - Alert user when distracted too long
- **Recording** - Save attention timeline with quiz answers
- **Multiple faces** - Detect if someone else enters frame
- **Head pose** - Detect if looking at different screen
- **Eye gaze** - Track where student is looking

## Support

If you have questions or issues:
1. Check the browser console for errors
2. Review the component code
3. Test with different browsers
4. Check MediaPipe documentation

## License

This demo is for educational purposes. Modify and use as needed for your project.
