'use client';

import { useState } from 'react';
import PythonAttentionMonitor from '@/components/PythonAttentionMonitor';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [attentionLog, setAttentionLog] = useState<{
    timestamp: string;
    status: string;
  }[]>([]);

  const questions = [
    {
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correct: 2,
    },
    {
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correct: 1,
    },
    {
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      correct: 1,
    },
  ];

  const handleStatusChange = (status: 'FOCUSED' | 'DISTRACTED') => {
    const timestamp = new Date().toLocaleTimeString();
    setAttentionLog((prev) => [
      { timestamp, status },
      ...prev.slice(0, 4), // Keep last 5 entries
    ]);
    console.log(`[${timestamp}] Attention status: ${status}`);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(null);
    }
  };

  return (
    <div style={styles.container}>
      {/* Attention Monitor - Fixed in corner */}
      <PythonAttentionMonitor
        onStatusChange={handleStatusChange}
        position="top-right"
        size="small"
      />

      <div style={styles.quizCard}>
        <h1 style={styles.title}>Sample Quiz</h1>
        <p style={styles.subtitle}>
          Answer the questions while the attention tracker monitors you
        </p>

        <div style={styles.questionContainer}>
          <div style={styles.questionHeader}>
            <span style={styles.questionNumber}>
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>

          <h2 style={styles.questionText}>
            {questions[currentQuestion].question}
          </h2>

          <div style={styles.optionsContainer}>
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(index)}
                style={{
                  ...styles.optionButton,
                  ...(selectedAnswer === index ? styles.optionSelected : {}),
                }}
              >
                <span style={styles.optionLetter}>
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            ))}
          </div>

          <div style={styles.navigation}>
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              style={{
                ...styles.navButton,
                ...(currentQuestion === 0 ? styles.navButtonDisabled : {}),
              }}
            >
              ← Previous
            </button>

            <button
              onClick={handleNext}
              disabled={currentQuestion === questions.length - 1}
              style={{
                ...styles.navButton,
                ...styles.navButtonPrimary,
                ...(currentQuestion === questions.length - 1
                  ? styles.navButtonDisabled
                  : {}),
              }}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Attention Log */}
        {attentionLog.length > 0 && (
          <div style={styles.logContainer}>
            <h3 style={styles.logTitle}>Attention Log</h3>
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

        <div style={styles.infoBox}>
          <p style={styles.infoText}>
            💡 <strong>Note:</strong> The attention tracker in the top-right
            corner uses Python + OpenCV (running on port 5000) for reliable
            face detection.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '40px 20px',
  },
  quizCard: {
    maxWidth: '800px',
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
    marginBottom: '40px',
  },
  questionContainer: {
    marginBottom: '30px',
  },
  questionHeader: {
    marginBottom: '20px',
  },
  questionNumber: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  questionText: {
    fontSize: '1.5em',
    color: '#333',
    marginBottom: '30px',
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '30px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 0.2s',
    textAlign: 'left',
  },
  optionSelected: {
    border: '2px solid #667eea',
    backgroundColor: '#f0f4ff',
  },
  optionLetter: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: '#667eea',
    color: 'white',
    fontWeight: 'bold',
    flexShrink: 0,
  },
  navigation: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
  },
  navButton: {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    backgroundColor: '#e0e0e0',
    color: '#333',
    transition: 'all 0.2s',
  },
  navButtonPrimary: {
    backgroundColor: '#667eea',
    color: 'white',
  },
  navButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  logContainer: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
  },
  logTitle: {
    margin: '0 0 15px 0',
    color: '#333',
    fontSize: '1.2em',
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
    fontSize: '14px',
    fontWeight: 'bold',
  },
  infoBox: {
    marginTop: '30px',
    padding: '15px',
    backgroundColor: '#e7f3ff',
    borderLeft: '4px solid #2196f3',
    borderRadius: '6px',
  },
  infoText: {
    margin: 0,
    color: '#555',
    fontSize: '14px',
  },
};
