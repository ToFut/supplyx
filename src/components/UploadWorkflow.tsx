import React from 'react';

interface UploadWorkflowProps {
  currentStep?: 'upload' | 'review' | 'process';
}

export const UploadWorkflow: React.FC<UploadWorkflowProps> = ({ currentStep = 'upload' }) => {
  return (
    <div className="upload-workflow-container">
      <div className="step-indicator-enhanced">
        <div className={`step-item ${currentStep === 'upload' ? 'active' : ''}`}>
          <span className="step-icon">📁</span>
          <span className="step-text">Upload Files</span>
        </div>
        <div className="step-connector"></div>
        <div className={`step-item ${currentStep === 'review' ? 'active' : ''}`}>
          <span className="step-icon">🔍</span>
          <span className="step-text">Review</span>
        </div>
        <div className="step-connector"></div>
        <div className={`step-item ${currentStep === 'process' ? 'active' : ''}`}>
          <span className="step-icon">⚡</span>
          <span className="step-text">Process</span>
        </div>
      </div>
    </div>
  );
};

