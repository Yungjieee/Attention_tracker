'use client';

import { useState } from 'react';
import PythonAttentionMonitor from '@/components/PythonAttentionMonitor';

export default function Home() {
  const [attentionLog, setAttentionLog] = useState<
    { timestamp: string; status: string }[]
  >([]);

  const handleStatusChange = (status: 'FOCUSED' | 'DISTRACTED') => {
    const timestamp = new Date().toLocaleTimeString();
    setAttentionLog((prev) => [
      { timestamp, status },
      ...prev.slice(0, 9), // Keep last 10 entries
    ]);
    console.log(`[${timestamp}] Status changed to: ${status}`);
  };

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>Attention Tracker Demo</h1>
        <p style={styles.subtitle}>
          Real-time attention monitoring using Python + OpenCV
        </p>

        <PythonAttentionMonitor
          onStatusChange={handleStatusChange}
          position="top-right"
          size="medium"
        />

        {/* Attention Log */}
        {attentionLog.length > 0 && (
          <div style={styles.logContainer}>
            <h3 style={styles.logTitle}>Status Change Log</h3>
            <div style={styles.logList}>
              {attentionLog.map((entry, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.logEntry,
                    backgroundColor:
                      entry.status === 'FOCUSED' ? '#d4edda' : '#f8d7da',
                  }}
                >
                  <span style={styles.logTime}>{entry.timestamp}</span>
                  <span
                    style={{
                      ...styles.logStatus,
                      color: entry.status === 'FOCUSED' ? '#28a745' : '#dc3545',
                    }}
                  >
                    {entry.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div style={styles.instructions}>
          <h3 style={styles.instructionsTitle}>Try it out:</h3>
          <ul style={styles.instructionsList}>
            <li>Allow camera access when prompted</li>
            <li>Look at the screen - you should see "FOCUSED" status</li>
            <li>Look away or move out of frame for 2 seconds</li>
            <li>Status will change to "DISTRACTED"</li>
            <li>Green box shows your face is detected</li>
            <li>Blue dots show facial keypoints</li>
          </ul>
        </div>

        {/* Integration Example */}
        <div style={styles.codeExample}>
          <h3 style={styles.codeTitle}>How to integrate in your quiz app:</h3>
          <pre style={styles.code}>
            {`// In your quiz page component:
import AttentionTracker from '@/components/AttentionTracker';

export default function QuizPage() {
  const handleAttentionChange = (status) => {
    // Log to your database
    console.log('Attention status:', status);

    // Or update state
    setQuizData(prev => ({
      ...prev,
      attentionStatus: status
    }));
  };

  return (
    <div className="quiz-container">
      {/* Your quiz questions */}
      <QuizContent />

      {/* Attention tracker in corner */}
      <AttentionTracker
        onStatusChange={handleAttentionChange}
        distractionThreshold={2}
        showPreview={true}
      />
    </div>
  );
}`}
          </pre>
        </div>
      </div>
    </main>
  );
}

// Styles
const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    fontSize: '2.5em',
    marginBottom: '10px',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    fontSize: '1.1em',
    marginBottom: '30px',
  },
  logContainer: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    maxWidth: '600px',
    margin: '30px auto 0',
  },
  logTitle: {
    margin: '0 0 15px 0',
    color: '#333',
  },
  logList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  logEntry: {
    padding: '10px 15px',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logTime: {
    fontSize: '14px',
    color: '#555',
  },
  logStatus: {
    fontSize: '16px',
    fontWeight: 'bold',
  },
  instructions: {
    marginTop: '40px',
    padding: '20px',
    backgroundColor: '#e7f3ff',
    borderRadius: '10px',
    borderLeft: '4px solid #2196f3',
  },
  instructionsTitle: {
    margin: '0 0 15px 0',
    color: '#2196f3',
  },
  instructionsList: {
    margin: 0,
    paddingLeft: '20px',
    color: '#555',
    lineHeight: '1.8',
  },
  codeExample: {
    marginTop: '40px',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
  },
  codeTitle: {
    margin: '0 0 15px 0',
    color: '#333',
  },
  code: {
    backgroundColor: '#282c34',
    color: '#abb2bf',
    padding: '20px',
    borderRadius: '8px',
    overflow: 'auto',
    fontSize: '14px',
    lineHeight: '1.6',
  },
};
