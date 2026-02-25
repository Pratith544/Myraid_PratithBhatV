# Task Management Application

A production-ready, full-stack task management application built with Next.js, MongoDB, and modern security practices.

## Features

✅ **User Authentication**
- Secure user registration and login
- JWT-based authentication
- HTTP-only cookie storage for tokens

✅ **Task Management**
- Create, read, update, and delete tasks
- Three task statuses: TODO, IN_PROGRESS, DONE
- Rich task descriptions

✅ **Advanced Search & Filtering**
- Pagination with customizable limits
- Filter tasks by status
- Full-text search by title and description

✅ **Security**
- Bcrypt password hashing
- AES encryption for sensitive data
- Input validation with Zod
- Protection against SQL injection
- Secure cookie configuration (HttpOnly, Secure, SameSite)
- User authorization (users only access their own tasks)

✅ **User Experience**
- Responsive design with Tailwind CSS
- Modern UI with Radix UI components
- Toast notifications
- Real-time task updates

## Tech Stack

### Frontend
- **Framework**: Next.js 13+ with App Router
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + custom components
- **Forms**: React Hook Form + Zod validation
- **State**: React hooks
- **Notifications**: Sonner

### Backend
- **Runtime**: Node.js with Next.js API Routes
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JWT tokens
- **Password Hashing**: Bcryptjs
- **Encryption**: Crypto-JS (AES)
- **Validation**: Zod

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- MongoDB Atlas account (or local MongoDB)
- Git (for version control)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd project
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Encryption
ENCRYPTION_KEY=your_32_character_encryption_key_here

# Environment
NODE_ENV=development
```

### Replace these with your actual values:
- **MONGODB_URI**: Get from MongoDB Atlas connection string
- **JWT_SECRET**: Generate a strong random string (min 32 characters)
- **ENCRYPTION_KEY**: Generate a 32-character encryption key

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm run start
```

## Project Structure

```
project/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── route.ts          # Login/Register endpoints
│   │   │   ├── check/route.ts    # Auth check endpoint
│   │   │   └── logout/route.ts   # Logout endpoint
│   │   └── tasks/
│   │       ├── route.ts          # Task CRUD endpoints
│   │       └── [id]/route.ts     # Individual task endpoint
│   ├── login/page.tsx            # Login page
│   ├── register/page.tsx         # Registration page
│   ├── dashboard/page.tsx        # Main dashboard
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── ui/                       # Radix UI components
│   ├── TaskList.tsx              # Task list component
│   ├── CreateTaskDialog.tsx      # Create task form
│   └── EditTaskDialog.tsx        # Edit task form
├── lib/
│   ├── db.ts                     # MongoDB connection
│   ├── jwt.ts                    # JWT utilities
│   ├── encryption.ts             # AES encryption
│   ├── validation.ts             # Zod schemas
│   └── models/
│       ├── User.ts               # User schema
│       └── Task.ts               # Task schema
├── .env.local                    # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth?action=register` - Register new user
- `POST /api/auth?action=login` - Login user
- `GET /api/auth/check` - Check authentication status
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - List tasks (with pagination, filtering, search)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get single task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation with examples.

## Security Implementation

### 1. Authentication & Authorization
- JWT tokens with 7-day expiration
- HTTP-only, Secure, SameSite cookies
- User isolation (users only see their own tasks)

### 2. Password Security
- Bcryptjs with salt rounds = 10
- Passwords never stored in plain text
- Password comparison on login

### 3. Data Encryption
- AES encryption for sensitive fields
- Encryption key stored in environment variables
- Decryption available on data retrieval

### 4. Input Validation
- Zod schema validation for all inputs
- Email format validation
- Password strength requirements
- Task field length limits

### 5. SQL Injection Prevention
- MongoDB parameterized queries via Mongoose
- No string concatenation in queries
- Schema-based validation

### 6. CORS & Security Headers
- Secure cookie flags configured
- Origin validation
- CSRF protection via SameSite cookies

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `MONGODB_URI`
     - `JWT_SECRET`
     - `ENCRYPTION_KEY`
     - `NODE_ENV=production`

3. **Deploy**
   - Click Deploy
   - Vercel will automatically build and deploy

### Environment Variables for Production
Make sure to update:
- `JWT_SECRET`: Use a strong random string
- `ENCRYPTION_KEY`: Use a secure 32-character string
- `NODE_ENV`: Set to `production`
- `MONGODB_URI`: Use production MongoDB instance

## Testing

### Manual Testing

1. **Register a new account**
   - Go to `/register`
   - Fill in details
   - Submit

2. **Create tasks**
   - Go to `/dashboard`
   - Click "Create New Task"
   - Add title and description

3. **Filter & Search**
   - Use status filter dropdown
   - Use search input to find tasks

4. **Edit & Delete**
   - Click Edit on a task card
   - Modify and save
   - Or delete the task

### API Testing with cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth?action=register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123",
    "confirmPassword": "TestPass123"
  }'

# Login
curl -X POST http://localhost:3000/api/auth?action=login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }' \
  -c cookies.txt

# Create Task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "Task description",
    "status": "TODO"
  }' \
  -b cookies.txt

# List Tasks
curl http://localhost:3000/api/tasks?page=1&limit=10 -b cookies.txt

# Update Task
curl -X PUT http://localhost:3000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{
    "status": "DONE"
  }' \
  -b cookies.txt
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  status: String (TODO|IN_PROGRESS|DONE),
  userId: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

## Troubleshooting

### MongoDB Connection Issues
- Verify `MONGODB_URI` in `.env.local`
- Check IP whitelist in MongoDB Atlas
- Ensure database credentials are correct

### JWT Errors
- Make sure `JWT_SECRET` is set
- Check cookie is being sent in requests
- Verify token hasn't expired

### Encryption Issues
- Verify `ENCRYPTION_KEY` is exactly 32 characters
- Use same key for consistency

### Build Errors
- Run `npm install` again
- Clear `.next` folder and rebuild
- Check Node.js version (16+)

## Performance Optimization

- Database indexes on frequently queried fields
- Pagination to limit data transfer
- Lazy loading of components
- CSS optimization with Tailwind

## Future Enhancements

- Task categories/labels
- Collaborative task sharing
- Task due dates and reminders
- File attachments
- Activity logging
- Mobile app
- WebSocket for real-time updates

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push and create a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions:
1. Check existing issues
2. Create a new GitHub issue
3. Include detailed reproduction steps

---

**Built with ❤️ using Next.js and MongoDB**
