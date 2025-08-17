# TODO App

A simple, modern TODO application built with Node.js, Express, and PostgreSQL. Features include user identification via cookies, task management, and AWS Elastic Beanstalk deployment compatibility.

## Features

- ✅ **User Management**: Automatic unique user identification via cookies
- 📝 **Task Management**: Create, read, update, delete, and toggle tasks
- 🎨 **Modern UI**: Responsive design with smooth animations
- 🔍 **Filtering**: View all, active, or completed tasks
- 📱 **Mobile Friendly**: Responsive design for all devices
- 🚀 **AWS Ready**: Compatible with Elastic Beanstalk deployment

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Authentication**: Cookie-based user identification
- **Deployment**: AWS Elastic Beanstalk compatible

## Prerequisites

- Node.js 16.0.0 or higher
- PostgreSQL database
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd goit-fcc-fp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your database credentials:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
   NODE_ENV=development
   PORT=3000
   ```

4. **Set up PostgreSQL database**
   ```sql
   CREATE DATABASE todo_app;
   ```

5. **Start the application**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

The app will be available at `http://localhost:3000`

## API Endpoints

### User Management
- `GET /api/user` - Identify/create user and return user ID

### Task Management
- `GET /api/tasks` - Get all tasks for the current user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update an existing task
- `DELETE /api/tasks/:id` - Delete a task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion status

### Health Check
- `GET /health` - Application health status (for AWS monitoring)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(36) REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## AWS Elastic Beanstalk Deployment

### 1. Prepare for Deployment
```bash
# Install dependencies
npm install --production

# Create deployment package
zip -r todo-app.zip . -x "node_modules/*" ".git/*" ".env" "*.log"
```

### 2. Environment Variables
Set these environment variables in your Elastic Beanstalk environment:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NODE_ENV`: `production`
- `PORT`: `8081` (EB default)

### 3. Database Setup
- Use Amazon RDS for PostgreSQL
- Ensure security groups allow connection from EB environment
- Set up SSL connection (handled automatically in production)

### 4. Deploy
- Upload the zip file to Elastic Beanstalk
- Wait for deployment to complete
- Access your app via the provided URL

## Development

### Project Structure
```
goit-fcc-fp/
├── app.js              # Main Express application
├── package.json        # Dependencies and scripts
├── public/            # Static files
│   ├── index.html     # Main HTML file
│   ├── styles.css     # CSS styles
│   └── script.js      # Frontend JavaScript
├── env.example        # Environment variables template
└── README.md          # This file
```

### Available Scripts
- `npm start` - Start the production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests (placeholder)

## Security Features

- **User Isolation**: Each user can only access their own tasks
- **SQL Injection Protection**: Parameterized queries
- **XSS Protection**: HTML escaping for user input
- **Secure Cookies**: HttpOnly, secure, and sameSite flags
- **CORS Support**: Configurable cross-origin requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
1. Check the existing issues
2. Create a new issue with detailed description
3. Include environment details and error logs
