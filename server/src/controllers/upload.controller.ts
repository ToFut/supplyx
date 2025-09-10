import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { FileExtractionService } from '../services/file-extraction.service';

export class UploadController {
  private fileExtractionService = new FileExtractionService();

  async uploadProjectFiles(req: AuthRequest, res: Response) {
    try {
      if (!req.files || !Array.isArray(req.files)) {
        return res.status(400).json({ message: 'No files uploaded' });
      }

      const { projectId } = req.body;
      
      if (!projectId) {
        return res.status(400).json({ message: 'Project ID is required' });
      }

      // Process uploaded files
      const uploadedFiles = req.files.map((file: Express.Multer.File) => ({
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        type: file.mimetype,
        url: `/uploads/${file.filename}`,
        uploadedAt: new Date()
      }));

      // Start async file processing
      const jobId = await this.fileExtractionService.startExtraction(projectId, uploadedFiles, req.user!._id.toString());

      res.json({
        message: 'Files uploaded successfully',
        files: uploadedFiles,
        jobId,
        status: 'processing'
      });
    } catch (error: any) {
      res.status(500).json({ message: 'Upload failed', error: error.message });
    }
  }

  async processFiles(req: AuthRequest, res: Response) {
    try {
      const { projectId, files } = req.body;

      if (!projectId || !files || !Array.isArray(files)) {
        return res.status(400).json({ message: 'Project ID and files are required' });
      }

      // Start file processing
      const jobId = await this.fileExtractionService.startExtraction(projectId, files, req.user!._id.toString());

      res.json({
        message: 'File processing started',
        jobId,
        status: 'processing'
      });
    } catch (error: any) {
      res.status(500).json({ message: 'Processing failed', error: error.message });
    }
  }

  async getExtractionStatus(req: AuthRequest, res: Response) {
    try {
      const { jobId } = req.params;

      const status = await this.fileExtractionService.getExtractionStatus(jobId);

      if (!status) {
        return res.status(404).json({ message: 'Job not found' });
      }

      res.json(status);
    } catch (error: any) {
      res.status(500).json({ message: 'Failed to get status', error: error.message });
    }
  }
}