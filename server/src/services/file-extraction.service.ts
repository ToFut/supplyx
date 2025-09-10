import fs from 'fs';
import path from 'path';
import Project from '../models/Project.model';

interface ExtractionJob {
  id: string;
  projectId: string;
  userId: string;
  status: 'processing' | 'completed' | 'failed';
  progress: number;
  extractedItems: any[];
  error?: string;
  startedAt: Date;
  completedAt?: Date;
}

export class FileExtractionService {
  private jobs: Map<string, ExtractionJob> = new Map();

  async startExtraction(projectId: string, files: any[], userId: string): Promise<string> {
    const jobId = this.generateJobId();
    
    const job: ExtractionJob = {
      id: jobId,
      projectId,
      userId,
      status: 'processing',
      progress: 0,
      extractedItems: [],
      startedAt: new Date()
    };

    this.jobs.set(jobId, job);

    // Start async processing
    this.processFiles(job, files);

    return jobId;
  }

  async getExtractionStatus(jobId: string): Promise<ExtractionJob | null> {
    return this.jobs.get(jobId) || null;
  }

  private async processFiles(job: ExtractionJob, files: any[]) {
    try {
      let totalItems: any[] = [];
      let progress = 0;

      for (const file of files) {
        // Update progress
        progress = Math.floor(((files.indexOf(file) + 1) / files.length) * 100);
        job.progress = progress;

        // Extract items based on file type
        const items = await this.extractFromFile(file);
        totalItems = [...totalItems, ...items];

        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Generate some realistic furniture items for demo
      const demoItems = this.generateDemoItems();
      totalItems = [...totalItems, ...demoItems];

      // Update project with extracted items
      await Project.findByIdAndUpdate(job.projectId, {
        extractedItems: totalItems,
        status: 'matching'
      });

      // Mark job as completed
      job.status = 'completed';
      job.progress = 100;
      job.extractedItems = totalItems;
      job.completedAt = new Date();

    } catch (error: any) {
      job.status = 'failed';
      job.error = error.message;
      job.completedAt = new Date();
    }
  }

  private async extractFromFile(file: any): Promise<any[]> {
    // In a real implementation, this would use OCR, PDF parsing, etc.
    // For now, we'll simulate extraction based on file type
    
    const extension = path.extname(file.originalName).toLowerCase();
    
    switch (extension) {
      case '.pdf':
        return this.extractFromPDF(file);
      case '.xlsx':
      case '.xls':
        return this.extractFromExcel(file);
      case '.csv':
        return this.extractFromCSV(file);
      default:
        return [];
    }
  }

  private async extractFromPDF(file: any): Promise<any[]> {
    // Simulate PDF extraction - would use pdf-parse or similar
    return [
      {
        category: 'Seating',
        item: 'Executive Chair',
        quantity: 50,
        specifications: {
          material: 'Leather',
          color: 'Black',
          brand: 'Herman Miller'
        },
        room: 'Office',
        floor: '1st Floor'
      }
    ];
  }

  private async extractFromExcel(file: any): Promise<any[]> {
    // Simulate Excel extraction - would use xlsx library
    return [
      {
        category: 'Tables',
        item: 'Conference Table',
        quantity: 12,
        specifications: {
          material: 'Oak Wood',
          size: '8ft x 4ft',
          shape: 'Rectangular'
        },
        room: 'Conference Room',
        floor: '2nd Floor'
      }
    ];
  }

  private async extractFromCSV(file: any): Promise<any[]> {
    // Simulate CSV extraction - would use csv-parser
    return [
      {
        category: 'Storage',
        item: 'Filing Cabinet',
        quantity: 25,
        specifications: {
          material: 'Steel',
          drawers: 4,
          lock: true
        },
        room: 'Office',
        floor: '1st Floor'
      }
    ];
  }

  private generateDemoItems(): any[] {
    // Generate realistic furniture items for hotel demo
    const categories = [
      {
        category: 'Beds',
        items: [
          { item: 'King Bed', quantity: 150, room: 'Guest Room', specifications: { size: 'King', brand: 'Hilton Standard' } },
          { item: 'Queen Bed', quantity: 97, room: 'Guest Room', specifications: { size: 'Queen', brand: 'Hilton Standard' } }
        ]
      },
      {
        category: 'Seating',
        items: [
          { item: 'Armchair', quantity: 247, room: 'Guest Room', specifications: { material: 'Fabric', color: 'Beige' } },
          { item: 'Dining Chair', quantity: 400, room: 'Restaurant', specifications: { material: 'Wood', style: 'Modern' } },
          { item: 'Lounge Chair', quantity: 150, room: 'Lobby', specifications: { material: 'Leather', color: 'Brown' } },
          { item: 'Bar Stool', quantity: 40, room: 'Bar', specifications: { height: '30in', material: 'Metal' } }
        ]
      },
      {
        category: 'Tables',
        items: [
          { item: 'Bedside Table', quantity: 494, room: 'Guest Room', specifications: { material: 'Wood', drawers: 2 } },
          { item: 'Dining Table', quantity: 100, room: 'Restaurant', specifications: { size: '4-person', shape: 'Round' } },
          { item: 'Coffee Table', quantity: 50, room: 'Lobby', specifications: { material: 'Glass', shape: 'Rectangular' } },
          { item: 'Desk', quantity: 247, room: 'Guest Room', specifications: { size: 'Compact', material: 'Wood' } }
        ]
      },
      {
        category: 'Case Goods',
        items: [
          { item: 'Wardrobe', quantity: 247, room: 'Guest Room', specifications: { doors: 2, material: 'Wood' } },
          { item: 'Dresser', quantity: 247, room: 'Guest Room', specifications: { drawers: 6, material: 'Wood' } },
          { item: 'TV Stand', quantity: 247, room: 'Guest Room', specifications: { size: '55in TV', material: 'Wood' } }
        ]
      },
      {
        category: 'Lighting',
        items: [
          { item: 'Table Lamp', quantity: 494, room: 'Guest Room', specifications: { type: 'LED', color: 'Warm White' } },
          { item: 'Floor Lamp', quantity: 50, room: 'Lobby', specifications: { height: '6ft', type: 'LED' } },
          { item: 'Chandelier', quantity: 15, room: 'Restaurant', specifications: { size: 'Large', style: 'Modern' } }
        ]
      },
      {
        category: 'Outdoor',
        items: [
          { item: 'Pool Chair', quantity: 100, room: 'Pool Deck', specifications: { material: 'Aluminum', cushion: true } },
          { item: 'Umbrella', quantity: 50, room: 'Pool Deck', specifications: { size: '9ft', color: 'Blue' } },
          { item: 'Outdoor Table', quantity: 25, room: 'Pool Deck', specifications: { material: 'Teak', size: '6-person' } },
          { item: 'Lounge Chair', quantity: 80, room: 'Beach', specifications: { material: 'Wicker', cushion: true } }
        ]
      }
    ];

    const allItems: any[] = [];
    categories.forEach(category => {
      category.items.forEach(item => {
        allItems.push({
          category: category.category,
          ...item,
          floor: this.getRandomFloor()
        });
      });
    });

    return allItems;
  }

  private getRandomFloor(): string {
    const floors = ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor', 'Pool Level'];
    return floors[Math.floor(Math.random() * floors.length)];
  }

  private generateJobId(): string {
    return Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9);
  }
}