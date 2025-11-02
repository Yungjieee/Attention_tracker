# Hybrid Setup Guide: Python Backend + Next.js Frontend

This guide shows how to integrate the Python attention tracker with your Next.js quiz application.

## Architecture

```
┌─────────────────────────┐
│   Next.js Frontend      │
│   (Port 3000)           │
│   - Quiz UI             │
│   - User Interaction    │
└───────────┬─────────────┘
            │
            │ Fetches video feed & status
            │ via HTTP
            ▼
┌─────────────────────────┐
│   Python Flask Backend  │
│   (Port 5000)           │
│   - Webcam Access       │
│   - OpenCV Detection    │
│   - Face/Eye Tracking   │
└─────────────────────────┘
```

## Prerequisites

- Python 3.11+
- Node.js 18+
- Webcam

## Setup Instructions

### Step 1: Install Python Dependencies

```bash
# Navigate to project root
cd Attention_tracker

# Create virtual environment (recommended)
py -3.11 -m venv venv

# Activate virtual environment
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Install Python packages
pip install -r requirements.txt
```

### Step 2: Install Next.js Dependencies

```bash
# Navigate to Next.js demo
cd nextjs-demo

# Install packages
npm install
```

### Step 3: Start Python Backend

In **Terminal 1**:

```bash
# From project root
cd Attention_tracker

# Activate venv if not already
venv\Scripts\activate

# Start Flask server
python app.py
```

You should see:
```
Starting Attention Tracker Web App...
 * Running on http://127.0.0.1:5000
```

### Step 4: Start Next.js Frontend

In **Terminal 2**:

```bash
# From nextjs-demo directory
cd nextjs-demo

# Start Next.js dev server
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000
```

### Step 5: Open Quiz Page

Open your browser and go to:
```
http://localhost:3000/quiz
```

## What You'll See

1. **Quiz page** with questions in the center
2. **Attention monitor** in top-right corner showing:
   - Live video feed from Python
   - Green "FOCUSED" badge when looking at screen
   - Red "DISTRACTED" badge when not focused
3. **Attention log** showing status changes with timestamps

## How It Works

### Python Backend (Port 5000)

**Endpoints:**
- `GET /video_feed` - MJPEG video stream with face detection overlays
- `GET /status` - JSON response with current attention status

**Features:**
- OpenCV face detection (Haar Cascades)
- Eye detection for enhanced accuracy
- 2-second grace period before marking as distracted
- Real-time status updates

### Next.js Frontend (Port 3000)

**Components:**
- `PythonAttentionMonitor.tsx` - Embeds Python video feed
- `app/quiz/page.tsx` - Example quiz page with integration

**Features:**
- Polls Python backend every 500ms for status
- Displays live video feed
- Logs attention events with timestamps
- Callback function for status changes

## Using in Your Quiz App

### Basic Integration

```tsx
import PythonAttentionMonitor from '@/components/PythonAttentionMonitor';

export default function YourQuizPage() {
  const handleAttentionChange = (status: 'FOCUSED' | 'DISTRACTED') => {
    console.log('Status changed to:', status);

    // Log to your database
    // Update quiz state
    // Track distraction events
  };

  return (
    <div>
      {/* Your quiz content */}

      {/* Attention monitor */}
      <PythonAttentionMonitor
        onStatusChange={handleAttentionChange}
        position="top-right"
        size="small"
      />
    </div>
  );
}
```

### Component Props

```typescript
interface PythonAttentionMonitorProps {
  pythonBackendUrl?: string;  // Default: 'http://localhost:5000'
  onStatusChange?: (status: 'FOCUSED' | 'DISTRACTED') => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  size?: 'small' | 'medium' | 'large';
}
```

### Collecting Attention Data

```tsx
const [attentionData, setAttentionData] = useState({
  focusedTime: 0,
  distractedTime: 0,
  events: [] as { timestamp: Date; status: string }[]
});

const handleStatusChange = (status: 'FOCUSED' | 'DISTRACTED') => {
  setAttentionData(prev => ({
    ...prev,
    events: [...prev.events, { timestamp: new Date(), status }]
  }));
};

// Submit with quiz answers
const submitQuiz = async () => {
  await fetch('/api/submit-quiz', {
    method: 'POST',
    body: JSON.stringify({
      answers: quizAnswers,
      attentionData: attentionData
    })
  });
};
```

## Troubleshooting

### "Cannot connect to Python backend"

**Solution:** Make sure Flask is running:
```bash
python app.py
```

### "CORS Error"

**Solution:** Flask CORS is configured for `http://localhost:3000`. If your Next.js runs on a different port, update `app.py`:

```python
CORS(app, resources={r"/*": {"origins": ["http://localhost:YOUR_PORT"]}})
```

### "Webcam already in use"

**Solution:** Stop the desktop version (`attention_tracker.py`) if it's running. Only one application can access the webcam at a time.

### Next.js can't find component

**Solution:** Make sure you're importing from the correct path:
```tsx
import PythonAttentionMonitor from '@/components/PythonAttentionMonitor';
```

## Deployment

### Development
- Python: `python app.py` (port 5000)
- Next.js: `npm run dev` (port 3000)

### Production

**Option 1: Same Server**
- Deploy both on same VPS
- Use Nginx to proxy requests
- Python on internal port, Next.js on public port

**Option 2: Separate Services**
- Deploy Python to Railway/Render
- Deploy Next.js to Vercel
- Update `pythonBackendUrl` prop to production URL

## Advantages of This Approach

✅ **Reliable detection** - Uses proven OpenCV instead of experimental browser APIs
✅ **Better performance** - Python handles heavy CV processing
✅ **Easy integration** - Just embed a component in your quiz
✅ **Flexible** - Can switch backends without changing frontend
✅ **Production-ready** - Both Flask and Next.js are battle-tested

## Next Steps

1. Customize the quiz page for your needs
2. Add database logging for attention events
3. Create analytics dashboard
4. Add admin panel to review student attention
5. Deploy to production

## Questions?

Check the main [README.md](README.md) for more information about the Python backend.
