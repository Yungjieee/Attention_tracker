import cv2
import time

class AttentionTracker:
    def __init__(self):
        # Load pre-trained face detection model
        self.face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        self.eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

        # Initialize webcam
        self.cap = cv2.VideoCapture(0)

        # Attention tracking variables
        self.no_face_time = 0
        self.last_time = time.time()
        self.distraction_threshold = 2  # seconds without face detection = distracted

    def detect_attention(self, frame):
        """
        Detects if the person is focused or distracted based on face and eye detection.
        Returns: 'FOCUSED' or 'DISTRACTED'
        """
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

        # Detect faces
        faces = self.face_cascade.detectMultiScale(gray, 1.3, 5)

        current_time = time.time()
        time_delta = current_time - self.last_time
        self.last_time = current_time

        if len(faces) > 0:
            # Face detected - check for eyes as additional focus indicator
            for (x, y, w, h) in faces:
                roi_gray = gray[y:y+h, x:x+w]
                roi_color = frame[y:y+h, x:x+w]

                # Detect eyes within face region
                eyes = self.eye_cascade.detectMultiScale(roi_gray)

                # Draw rectangle around face
                cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)

                # Draw rectangles around eyes
                for (ex, ey, ew, eh) in eyes:
                    cv2.rectangle(roi_color, (ex, ey), (ex+ew, ey+eh), (0, 255, 255), 2)

                # If face is detected, reset distraction timer
                self.no_face_time = 0

                # Consider focused if both face and at least one eye is detected
                if len(eyes) >= 1:
                    return 'FOCUSED', frame
                else:
                    return 'FOCUSED', frame  # Still focused if face is visible

        else:
            # No face detected - increment distraction time
            self.no_face_time += time_delta

            if self.no_face_time >= self.distraction_threshold:
                return 'DISTRACTED', frame
            else:
                # Grace period - still considered focused
                return 'FOCUSED', frame

        return 'DISTRACTED', frame

    def run(self):
        """
        Main loop to run the attention tracker
        """
        print("Attention Tracker Started!")
        print("Press 'q' to quit")

        while True:
            ret, frame = self.cap.read()

            if not ret:
                print("Failed to grab frame")
                break

            # Detect attention status
            status, processed_frame = self.detect_attention(frame)

            # Display status on frame
            if status == 'FOCUSED':
                color = (0, 255, 0)  # Green
                text = "STATUS: FOCUSED"
            else:
                color = (0, 0, 255)  # Red
                text = "STATUS: DISTRACTED"

            # Add status text to frame
            cv2.putText(processed_frame, text, (10, 50),
                       cv2.FONT_HERSHEY_SIMPLEX, 1.5, color, 3)

            # Add instructions
            cv2.putText(processed_frame, "Press 'q' to quit", (10, processed_frame.shape[0] - 20),
                       cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)

            # Display the frame
            cv2.imshow('Attention Tracker', processed_frame)

            # Print status to console
            print(f"Current Status: {status}", end='\r')

            # Break loop on 'q' key press
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

        # Cleanup
        self.cap.release()
        cv2.destroyAllWindows()
        print("\nAttention Tracker Stopped")

def main():
    tracker = AttentionTracker()
    tracker.run()

if __name__ == "__main__":
    main()
