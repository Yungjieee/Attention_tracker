'use client';

import React, { useEffect, useState, useRef } from 'react';

type AttentionStatus = 'FOCUSED' | 'DISTRACTED';

interface PythonAttentionMonitorProps {
  pythonBackendUrl?: string;
  onStatusChange?: (status: AttentionStatus) => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  size?: 'small' | 'medium' | 'large';
}

export default function PythonAttentionMonitor({
  pythonBackendUrl = 'http://localhost:5000',
  onStatusChange,
  position = 'top-right',
  size = 'small',
}: PythonAttentionMonitorProps) {
  const [status, setStatus] = useState<AttentionStatus>('FOCUSED');
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string>('');
  const intervalRef = useRef<NodeJS.Timeout>();

  // Size configurations
  const sizes = {
    small: { width: 240, height: 180 },
    medium: { width: 320, height: 240 },
    large: { width: 480, height: 360 },
  };

  const dimensions = sizes[size];

  // Position configurations
  const positions = {
    'top-right': { top: 20, right: 20 },
    'top-left': { top: 20, left: 20 },
    'bottom-right': { bottom: 20, right: 20 },
    'bottom-left': { bottom: 20, left: 20 },
  };

  const positionStyle = positions[position];

  // Poll Python backend for status
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await fetch(`${pythonBackendUrl}/status`);
        if (response.ok) {
          setIsConnected(true);
          setError('');
        } else {
          setIsConnected(false);
          setError('Python backend returned an error');
        }
      } catch (err) {
        setIsConnected(false);
        setError('Cannot connect to Python backend. Make sure Flask is running on port 5000.');
      }
    };

    // Check connection immediately
    checkConnection();

    // Poll for status every 500ms
    intervalRef.current = setInterval(async () => {
      try {
        const response = await fetch(`${pythonBackendUrl}/status`);
        if (response.ok) {
          const data = await response.json();
          const newStatus = data.status as AttentionStatus;

          if (newStatus !== status) {
            setStatus(newStatus);
            onStatusChange?.(newStatus);
          }
        }
      } catch (err) {
        console.error('Error fetching status:', err);
      }
    }, 500);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [pythonBackendUrl, status, onStatusChange]);

  return (
    <div style={{ ...styles.container, ...positionStyle, ...dimensions }}>
      {/* Video feed from Python Flask */}
      {isConnected ? (
        <>
          <img
            src={`${pythonBackendUrl}/video_feed`}
            alt="Attention Monitor"
            style={styles.video}
          />

          {/* Status indicator */}
          <div
            style={{
              ...styles.statusBadge,
              backgroundColor: status === 'FOCUSED' ? '#28a745' : '#dc3545',
            }}
          >
            {status}
          </div>
        </>
      ) : (
        <div style={styles.error}>
          <p style={styles.errorTitle}>⚠️ Connection Error</p>
          <p style={styles.errorMessage}>{error}</p>
          <p style={styles.errorHint}>
            Run: <code>python app.py</code>
          </p>
        </div>
      )}
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'fixed',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
    zIndex: 1000,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  statusBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    padding: '4px 12px',
    borderRadius: '6px',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '12px',
    textTransform: 'uppercase',
  },
  error: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    padding: '20px',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    textAlign: 'center',
  },
  errorTitle: {
    margin: '0 0 10px 0',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  errorMessage: {
    margin: '0 0 10px 0',
    fontSize: '12px',
  },
  errorHint: {
    margin: 0,
    fontSize: '11px',
    fontFamily: 'monospace',
  },
};
