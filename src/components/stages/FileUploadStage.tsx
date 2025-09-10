import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';

export const FileUploadStage: React.FC = () => {
  const { state, updateState } = useAppState();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showDemoHint, setShowDemoHint] = useState(true);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(Array.from(e.dataTransfer.files));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = async (files: File[]) => {
    setIsProcessing(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsComplete(true);
          updateState({
            projectData: {
              ...state.projectData,
              files,
              extractedData: {
                itemCount: 3200,
                categoryCount: 12,
                zoneCount: 8
              }
            }
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  if (isComplete) {
    return (
      <div className="stage-container">
        <div className="stage-header">
          <div>
            <h2 className="stage-title">✅ Upload Complete</h2>
            <p className="stage-subtitle">Files processed successfully</p>
          </div>
        </div>
        
        <Card variant="elevated" className="success-card">
          <CardContent className="text-center py-8">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-2xl font-bold mb-2">3,200 items in 12 categories</h3>
            <p className="text-gray-600 mb-6">8 zones identified across the project</p>
            <Button variant="primary" size="lg" onClick={() => updateState({ currentStage: 'key-elements' })}>
              View Extracted Items →
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className="stage-container">
        <div className="stage-header">
          <div>
            <h2 className="stage-title">⚡ Processing Files</h2>
            <p className="stage-subtitle">Extracting items and categories...</p>
          </div>
        </div>
        
        <Card variant="elevated">
          <CardContent className="py-8">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4 animate-pulse">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Processing...</h3>
              <p className="text-gray-600">Analyzing documents with AI</p>
            </div>
            <ProgressBar value={uploadProgress} animated showValue />
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleDemoNext = () => {
    setShowDemoHint(false);
    // Simulate file upload for demo
    const demoFiles = [
      new File(['mock content'], 'hotel_renovation_plans.pdf', { type: 'application/pdf' }),
      new File(['mock content'], 'furniture_specs.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
      new File(['mock content'], 'floor_plan.dwg', { type: 'application/acad' })
    ];
    processFiles(demoFiles);
  };

  return (
    <div className="stage-container">
      <div className="stage-header">
        <div>
          <h2 className="stage-title">File Upload & Parsing</h2>
          <p className="stage-subtitle">Upload your project files to begin</p>
        </div>
        <div className="stage-actions">
          <Button variant="ghost" onClick={handleDemoNext}>
            Demo: Skip Upload
          </Button>
        </div>
      </div>
      
      <Card variant={isDragging ? 'bordered' : 'default'} className="upload-zone">
        <CardContent>
          <div
            className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📁</div>
              <h3 className="text-2xl font-bold mb-2">Drop Files Here</h3>
              <p className="text-gray-600 mb-4">or click to browse</p>
              <div className="flex gap-2 justify-center mb-6">
                <span className="badge badge-info">PDF</span>
                <span className="badge badge-info">DWG</span>
                <span className="badge badge-info">Excel</span>
                <span className="badge badge-info">Images</span>
              </div>
              
              <div className="flex gap-4 justify-center">
                <input
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-input"
                  accept=".pdf,.dwg,.xlsx,.xls,.jpg,.jpeg,.png"
                />
                <label htmlFor="file-input">
                  <Button variant="primary" size="lg" as="span">
                    Select Files
                  </Button>
                </label>
                <Button variant="secondary" size="lg" onClick={handleDemoNext}>
                  Demo: Continue →
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {showDemoHint && (
        <Card variant="default" className="mt-4 demo-hint-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 text-sm">
              <span>💡</span>
              <div>
                <p className="font-medium text-gray-800 mb-1">Demo Mode Active</p>
                <p className="text-gray-600">Click "Demo: Continue" to simulate file upload with sample Miami hotel renovation files, or upload real files to test the interface.</p>
              </div>
              <button 
                onClick={() => setShowDemoHint(false)} 
                className="ml-auto text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};