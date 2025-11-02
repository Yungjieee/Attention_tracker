# Attention Tracker

A simple attention tracking system that uses your laptop's webcam to detect whether a student is focused or distracted during online classes or quizzes.

## Features

- Real-time face detection using webcam
- Eye detection for enhanced focus tracking
- Simple output: **FOCUSED** or **DISTRACTED**
- Visual feedback with color-coded status (Green = Focused, Red = Distracted)
- Automatic detection with 2-second grace period

## How It Works

The system tracks attention by:
1. Detecting the presence of a face in the webcam feed
2. Detecting eyes within the face region
3. If no face is detected for more than 2 seconds, status changes to "DISTRACTED"
4. If a face is present, status shows "FOCUSED"

## Installation

### Option 1: Using Python 3.11 Virtual Environment (Recommended)

1. Create a virtual environment with Python 3.11:
```bash
py -3.11 -m venv venv
```

2. Activate the virtual environment:
```bash
venv\Scripts\activate
```

3. Install the required dependencies:
```bash
pip install -r requirements.txt
```

### Option 2: Direct Installation

```bash
pip install -r requirements.txt
```

## Usage

### Web Version (Recommended)

1. Run the Flask web application:
```bash
python app.py
```

2. Open your browser and go to: **http://localhost:5000**

3. The web interface will show:
   - Live webcam feed with face/eye detection overlay
   - Real-time status display (Green = FOCUSED, Red = DISTRACTED)
   - Instructions and information

4. Press `Ctrl+C` in the terminal to stop the server

### Desktop Version

Run the desktop application:
```bash
python attention_tracker.py
```

- The webcam window will open showing the live feed
- Green text "STATUS: FOCUSED" appears when you're detected and looking at the screen
- Red text "STATUS: DISTRACTED" appears when you look away or leave the frame
- Press 'q' to quit the application

## Requirements

- Python 3.11+ (recommended) or Python 3.7+
- Webcam
- OpenCV (opencv-python)
- Flask (for web version)

## Use Cases

- Online class attendance monitoring
- Quiz/exam focus tracking
- Study session concentration monitoring
- Remote learning engagement detection
