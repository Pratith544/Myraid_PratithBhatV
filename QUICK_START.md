# Quick Start Guide

Get the Task Management Application up and running in minutes!

## 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up MongoDB

Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas):
- Create a free account
- Create a cluster
- Get your connection string
- Create a database user

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
# MongoDB connection (from Atlas)
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority

# Generate random secrets (run these commands):
# node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_generated_secret_here

# node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
ENCRYPTION_KEY=your_generated_key_here

NODE_ENV=development
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Test the Application

### Register a User
1. Click "Get Started" on the home page
2. Fill in: Name, Email, Password
3. Click "Sign Up"

### Create a Task
1. Go to Dashboard (automatic after registration)
2. Click "Create New Task"
3. Enter title and description
4. Click "Create Task"

### Manage Tasks
- **Search**: Use the search box to find tasks by title
- **Filter**: Use the status dropdown to filter tasks
- **Edit**: Click "Edit" on any task card
- **Delete**: Click "Delete" on any task card
- **Paginate**: Use Previous/Next buttons for more tasks

### Logout
- Click "Logout" in the top-right corner

## Testing with API

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth?action=register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Password123",
    "confirmPassword": "Password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth?action=login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }' \
  -c cookies.txt
```

**Create Task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Task",
    "description": "This is a test task",
    "status": "TODO"
  }' \
  -b cookies.txt
```

**List Tasks:**
```bash
curl http://localhost:3000/api/tasks?page=1&limit=10 -b cookies.txt
```

**List Completed Tasks:**
```bash
curl "http://localhost:3000/api/tasks?status=DONE" -b cookies.txt
```

**Search Tasks:**
```bash
curl "http://localhost:3000/api/tasks?search=meeting" -b cookies.txt
```

## Common Issues & Solutions

### MongoDB Connection Error
**Error**: "Cannot connect to MongoDB"

**Solution**:
1. Verify MONGODB_URI is correct
2. Check MongoDB user exists in Database Access
3. Verify IP whitelist includes your machine
4. Test connection string in MongoDB Compass

### Port Already in Use
**Error**: "Port 3000 is already in use"

**Solution**:
```bash
# Kill the process using port 3000
# On macOS/Linux:
lsof -i :3000
kill -9 <PID>

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port:
npm run dev -- -p 3001
```

### Environment Variable Not Found
**Error**: "MONGODB_URI is not defined"

**Solution**:
1. Verify .env.local file exists
2. Check file is in root directory
3. Restart development server
4. Verify environment variables have no spaces

### Build Errors
**Error**: "TypeScript compilation error"

**Solution**:
```bash
# Clear build cache and rebuild
rm -rf .next
npm run build

# Check for type errors
npx tsc --noEmit
```

## Project Structure Quick Reference

```
📁 project/
├── 📁 app/
│   ├── 📁 api/              API endpoints
│   ├── 📄 login/page.tsx    Login page
│   ├── 📄 register/page.tsx Register page
│   └── 📄 dashboard/page.tsx Main dashboard
├── 📁 components/           React components
├── 📁 lib/                  Utilities & models
├── 📄 .env.local           Environment variables
├── 📄 .env.example         Template
└── 📄 README.md            Full documentation
```

## Key Files to Know

### API Routes
- `app/api/auth/route.ts` - Login/Register
- `app/api/tasks/route.ts` - Task list & create
- `app/api/tasks/[id]/route.ts` - Edit & delete

### Components
- `components/TaskList.tsx` - Display tasks
- `components/CreateTaskDialog.tsx` - Create form
- `components/EditTaskDialog.tsx` - Edit form

### Libraries
- `lib/models/User.ts` - User database schema
- `lib/models/Task.ts` - Task database schema
- `lib/jwt.ts` - Authentication tokens
- `lib/validation.ts` - Input validation

## Documentation Files

- **README.md** - Complete documentation
- **API_DOCUMENTATION.md** - API response examples
- **DEPLOYMENT_GUIDE.md** - Deploy to Vercel
- **ARCHITECTURE.md** - System design
- **FEATURES_CHECKLIST.md** - Implementation status

## Next Steps

### After Testing Locally
1. Create GitHub account
2. Create new repository
3. Push code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
   git branch -M main
   git push -u origin main
   ```

### Ready to Deploy
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables
4. Click Deploy
5. Share your live URL!

## Getting Help

**Problem**: Feature not working?
- Check browser console for errors
- Look at server logs: `npm run dev` output
- Review API_DOCUMENTATION.md for endpoint examples

**Problem**: Database issues?
- Check MongoDB Atlas dashboard
- Verify connection string
- Check user permissions
- Look at Vercel function logs if deployed

**Problem**: Authentication failing?
- Verify cookies are enabled
- Check JWT_SECRET is consistent
- Clear browser cookies and try again

## Performance Tips

### Development
- Use React DevTools for debugging
- Check Network tab for API calls
- Monitor Database queries in MongoDB Atlas

### Production
- Enable Vercel Analytics
- Monitor MongoDB metrics
- Review server logs regularly
- Plan database backups

## What's Next?

### Short Term
- Test all features locally
- Deploy to Vercel
- Share with others

### Medium Term
- Add task due dates
- Implement task categories
- Add task sharing/collaboration

### Long Term
- Mobile app
- Real-time updates (WebSockets)
- Advanced analytics
- Export/Import features

---

**Stuck? Check DEPLOYMENT_GUIDE.md or ARCHITECTURE.md for more details!**
