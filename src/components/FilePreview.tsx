import React from 'react';

interface FilePreviewProps {
  confidenceScore?: number;
}

export const FilePreview: React.FC<FilePreviewProps> = ({ confidenceScore = 94 }) => {
  return (
    <div className="file-analysis-dashboard">
      <div className="analysis-header">
        <div className="confidence-meter-container">
          <div className="confidence-meter">
            <svg className="confidence-circle" viewBox="0 0 36 36">
              <circle className="confidence-background" cx="18" cy="18" r="16"/>
              <circle 
                className="confidence-progress" 
                cx="18" 
                cy="18" 
                r="16" 
                style={{ '--confidence': confidenceScore } as React.CSSProperties}
              />
            </svg>
            <div className="confidence-text">
              <div className="confidence-value">{confidenceScore}%</div>
              <div className="confidence-label">Analysis Confidence</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

