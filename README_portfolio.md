# Portfolio Builder

A MERN stack application that allows users to create professional portfolios by uploading their resumes. The app automatically parses resume data and populates customizable portfolio templates.

## Features

- 🤖 **AI Resume Parser** - Upload PDF/DOCX resumes and automatically extract data
- 🎨 **Multiple Templates** - Choose from professional, creative, minimal, and modern designs
- ✏️ **Customizable** - Edit all extracted information and customize your portfolio
- 📱 **Responsive** - All templates are mobile-friendly and responsive
- 🔗 **Public URLs** - Share your portfolio with a custom URL
- 🔐 **User Authentication** - Secure user accounts with JWT authentication

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads
- PDF-Parse for PDF extraction
- Mammoth for DOCX extraction

### Frontend
- React 18 with TypeScript
- Redux Toolkit for state management
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-builder
   ```

2. **Install dependencies for both client and server**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio-builder
   JWT_SECRET=your-secret-key-change-this-in-production
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your local machine or update the `MONGODB_URI` to point to your MongoDB Atlas cluster.

5. **Seed the database with sample templates**
   ```bash
   npm run seed
   ```

6. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 3000).

### Manual Setup

If you prefer to start the servers separately:

1. **Start the backend server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the frontend development server:**
   ```bash
   cd client
   npm start
   ```

## Project Structure

```
portfolio-builder/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── store/          # Redux store and slices
│   │   ├── types/          # TypeScript type definitions
│   │   └── hooks/          # Custom hooks
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/        # Route controllers
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Utility functions
│   └── package.json
└── package.json           # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Resume Processing
- `POST /api/resume/upload` - Upload and parse resume

### Portfolios
- `GET /api/portfolios` - Get user's portfolios
- `POST /api/portfolios` - Create new portfolio
- `GET /api/portfolios/public/:slug` - View public portfolio

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get specific template

## Usage

1. **Register/Login** - Create an account or login
2. **Choose Template** - Browse and select from available templates
3. **Upload Resume** - Upload your PDF or DOCX resume for automatic parsing
4. **Customize** - Edit the extracted information and customize your portfolio
5. **Publish** - Make your portfolio public and share the URL

## Resume Parser Features

The resume parser can extract:
- Personal information (name, email, phone, location)
- Work experience with company names and descriptions
- Education background
- Skills and technologies
- Contact information and social links

Supported formats:
- PDF files
- Microsoft Word documents (.docx)

## Templates

### Available Templates
1. **Professional Classic** - Clean design for corporate environments
2. **Creative Portfolio** - Modern layout for designers and artists
3. **Minimal Modern** - Clean minimal design with modern typography
4. **Tech Developer** (Premium) - Perfect for software developers
5. **Executive Business** (Premium) - Sophisticated design for executives

## Development

### Adding New Templates

1. Create a new template document in the database
2. Create the corresponding React component in `client/src/components/TemplateRenderer/`
3. Add the template to the template selection system

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Deployment

### Backend Deployment
- Set up environment variables in production
- Configure MongoDB connection
- Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
- Build the React app: `npm run build`
- Deploy to platforms like Netlify, Vercel, or serve with Express

## License

This project is licensed under the MIT License.

## Support

For support, email support@portfoliobuilder.com or create an issue in the repository.