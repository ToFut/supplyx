# SupplyX - Intelligent Procurement Platform

A modern, AI-powered procurement platform that streamlines the supplier discovery and ordering process for businesses. Built with React, TypeScript, Node.js, and MongoDB.

## 🚀 Features

### For Buyers
- **Smart File Processing**: Upload floor plans, FF&E schedules, and design specifications
- **AI-Powered Extraction**: Automatically extract furniture and equipment requirements from documents
- **Intelligent Supplier Matching**: Find the best suppliers based on requirements, location, and capacity
- **Project Management**: Track projects from conception to delivery
- **Real-time Chat**: Communicate with AI assistant for guidance throughout the process

### For Suppliers
- **RFQ Management**: Receive and respond to requests for quotations
- **Capability Matching**: Get matched with projects that fit your expertise
- **Order Management**: Track orders from acknowledgment to delivery
- **Production Tracking**: Update buyers on production status and delivery schedules

### For Administrators
- **User Management**: Manage buyer and supplier accounts
- **Platform Analytics**: Monitor platform usage and performance
- **Supplier Verification**: Verify and approve new suppliers

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for responsive, modern UI design
- **Vite** for fast development and building
- **Context API** for state management
- **Real-time updates** via WebSocket integration

### Backend (Node.js + Express)
- **Express.js** REST API with TypeScript
- **MongoDB** with Mongoose for data persistence
- **JWT** for authentication and authorization
- **Socket.IO** for real-time communication
- **Multer** for file upload handling
- **OpenAI Integration** for AI-powered features

### Key Services
- **File Extraction Service**: Process uploaded documents and extract requirements
- **Supplier Matching Service**: Advanced algorithm to match suppliers with projects
- **Authentication Service**: Secure user management with role-based access
- **Real-time Chat Service**: AI-powered assistance and notifications

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB 5.0+
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SupplyX-Demo
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env .env.local
   ```
   
   Edit `.env.local` with your configurations:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/supplyx
   JWT_SECRET=your-super-secret-jwt-key-change-this
   OPENAI_API_KEY=your-openai-api-key-optional
   STRIPE_SECRET_KEY=your-stripe-secret-key-optional
   UPLOAD_DIR=./uploads
   CLIENT_URL=http://localhost:5173
   ```

4. **Start MongoDB**
   ```bash
   # macOS with Homebrew
   brew services start mongodb/brew/mongodb-community
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:5.0
   ```

5. **Seed the database with demo data**
   ```bash
   npm run seed
   ```

6. **Build and start the backend**
   ```bash
   npm run build
   npm start
   
   # Or for development with hot reload
   npm run dev
   ```

### Frontend Setup

1. **Install frontend dependencies**
   ```bash
   cd ../  # Back to project root
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env .env.local
   ```
   
   Edit `.env.local`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### Demo Accounts

The seed script creates several demo accounts you can use:

**Buyer Account:**
- Email: `buyer@demo.com`
- Password: `password123`

**Supplier Accounts:**
- Email: `supplier1@demo.com` - `supplier5@demo.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@demo.com`
- Password: `password123`

### Getting Started

1. **Login** with a buyer account
2. **Create a Project** by clicking "Upload planning files"
3. **Upload Documents** - PDF floor plans, Excel schedules, etc.
4. **Review Extracted Items** - AI will process your files and extract furniture requirements
5. **Find Suppliers** - System will match you with relevant suppliers
6. **Create Orders** - Select suppliers and create purchase orders
7. **Track Progress** - Monitor order status and delivery schedules

## 🧪 Testing

### Backend Testing
```bash
cd server
npm test
```

### Frontend Testing
```bash
npm test
```

## 🚀 Deployment

### Production Build

**Backend:**
```bash
cd server
npm run build
npm start
```

**Frontend:**
```bash
npm run build
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Project Endpoints
- `GET /api/projects` - List user projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details

### File Upload Endpoints
- `POST /api/upload/project-files` - Upload project files
- `GET /api/upload/extraction-status/:jobId` - Check extraction status

### Supplier Endpoints
- `GET /api/suppliers/match/:projectId` - Get supplier matches
- `POST /api/suppliers/match/:projectId` - Find new matches

### Order Endpoints
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details

## 🔧 Development

### Project Structure

```
SupplyX-Demo/
├── src/                      # Frontend source code
│   ├── components/           # React components
│   ├── context/             # React context providers
│   ├── services/            # API services
│   └── types/               # TypeScript type definitions
├── server/                  # Backend source code
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic services
│   │   └── scripts/         # Database scripts
│   └── uploads/             # File uploads directory
└── public/                  # Static assets
```

### Key Technologies

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcrypt
- **File Upload**: Multer with local storage
- **Real-time**: Socket.IO

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for modern procurement teams.
