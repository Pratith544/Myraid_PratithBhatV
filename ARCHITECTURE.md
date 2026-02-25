# Architecture Documentation

## Overview

This is a modern full-stack web application built with Next.js, MongoDB, and TypeScript. The application follows a layered architecture with clear separation of concerns.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                   CLIENT LAYER (Next.js)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Pages        │  │ Components   │  │ State        │  │
│  │ - login      │  │ - TaskList   │  │ - React      │  │
│  │ - register   │  │ - Forms      │  │   hooks      │  │
│  │ - dashboard  │  │ - Dialogs    │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↓
              ┌─────────────────────────────┐
              │    HTTP/REST API LAYER      │
              │  (Next.js API Routes)       │
              └─────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                   SERVER LAYER (Node.js)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Auth         │  │ Task Routes  │  │ Middleware   │  │
│  │ - Register   │  │ - CRUD       │  │ - JWT Check  │  │
│  │ - Login      │  │ - Search     │  │ - Validation │  │
│  │ - Logout     │  │ - Filter     │  │ - Auth       │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                  UTILITY LAYER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ JWT Utils    │  │ Encryption   │  │ Validation   │  │
│  │ - Token Gen  │  │ - AES        │  │ - Zod        │  │
│  │ - Verify     │  │              │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                   DATA LAYER (Mongoose ORM)             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ User Model   │  │ Task Model   │  │ Indexes      │  │
│  │ - Schema     │  │ - Schema     │  │ - userId     │  │
│  │ - Methods    │  │ - Relations  │  │ - status     │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                   │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │ users        │  │ tasks        │                    │
│  │ collection   │  │ collection   │                    │
│  └──────────────┘  └──────────────┘                    │
└─────────────────────────────────────────────────────────┘
```

## File Structure

```
project/
├── app/
│   ├── api/                          # API Routes Layer
│   │   ├── auth/
│   │   │   ├── route.ts             # Login/Register endpoints
│   │   │   ├── check/route.ts       # Auth verification
│   │   │   └── logout/route.ts      # Logout endpoint
│   │   └── tasks/
│   │       ├── route.ts             # List, Create tasks
│   │       └── [id]/route.ts        # Get, Update, Delete (single task)
│   ├── dashboard/
│   │   └── page.tsx                 # Main application UI
│   ├── login/
│   │   └── page.tsx                 # Login page
│   ├── register/
│   │   └── page.tsx                 # Registration page
│   ├── layout.tsx                   # Root layout with Toaster
│   ├── page.tsx                     # Landing page
│   └── globals.css                  # Global styles
│
├── components/                       # React Components Layer
│   ├── TaskList.tsx                 # Task list display
│   ├── CreateTaskDialog.tsx         # Create task form
│   ├── EditTaskDialog.tsx           # Edit task form
│   └── ui/                          # Radix UI components
│
├── lib/                             # Utilities & Core Logic
│   ├── db.ts                        # MongoDB connection
│   ├── jwt.ts                       # JWT token management
│   ├── encryption.ts                # AES encryption utilities
│   ├── validation.ts                # Zod schemas
│   └── models/
│       ├── User.ts                  # User schema & methods
│       └── Task.ts                  # Task schema & relations
│
├── hooks/                           # React Hooks
│   └── use-toast.ts                 # Toast notification hook
│
├── .env.local                       # Environment variables (local)
├── .env.example                     # Environment template
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── next.config.js                   # Next.js config
├── README.md                        # Main documentation
├── API_DOCUMENTATION.md             # API endpoint documentation
├── DEPLOYMENT_GUIDE.md              # Deployment instructions
└── ARCHITECTURE.md                  # This file
```

## Key Design Patterns

### 1. **Layered Architecture**
- **Presentation Layer**: React components (TaskList, dialogs, pages)
- **API Layer**: Next.js API routes (endpoints)
- **Business Logic Layer**: Utilities (jwt, encryption, validation)
- **Data Access Layer**: Mongoose models and database connection

### 2. **Separation of Concerns**
- **Pages** handle route rendering
- **Components** handle UI logic
- **API Routes** handle business logic
- **Utility functions** handle cross-cutting concerns

### 3. **Authentication Flow**

```
User Input (Email/Password)
         ↓
Register/Login API
         ↓
Validate Input (Zod)
         ↓
Check User Exists / Hash Password (Bcryptjs)
         ↓
Generate JWT Token
         ↓
Set HTTP-Only Cookie
         ↓
Return User Data
```

### 4. **Task Management Flow**

```
User Action (Create/Update/Delete)
         ↓
Extract JWT from Cookie
         ↓
Verify Token Validity
         ↓
Extract User ID from Token
         ↓
Validate Input (Zod)
         ↓
Database Operation (Mongoose)
         ↓
User Authorization Check (User ID matching)
         ↓
Response to Client
```

## Security Implementation

### 1. **Authentication (JWT)**
- Location: `lib/jwt.ts`
- Signs tokens with HS256 algorithm
- 7-day expiration
- Tokens stored in HTTP-only cookies
- Automatically included in requests by browser

### 2. **Password Security**
- Location: `lib/models/User.ts`
- Hashed with bcryptjs before storage
- Salt rounds: 10
- Password never logged or exposed
- Comparison done with bcryptjs.compare()

### 3. **Data Encryption**
- Location: `lib/encryption.ts`
- Uses AES encryption from crypto-js
- Encryption key from environment
- Used for sensitive payload fields
- Transparent encryption/decryption

### 4. **Input Validation**
- Location: `lib/validation.ts`
- Uses Zod schema validation
- Type-safe schema definitions
- Email format validation
- String length limits
- Enum validation for status

### 5. **Authorization**
- Location: Each API route
- User ID extracted from JWT
- Database queries filtered by userId
- MongoDB ObjectId validation
- Prevents cross-user access

### 6. **Cookie Security**
```typescript
response.cookies.set('accessToken', token, {
  httpOnly: true,              // Not accessible via JavaScript
  secure: process.env.NODE_ENV === 'production',  // HTTPS only in production
  sameSite: 'lax',            // CSRF protection
  maxAge: 7 * 24 * 60 * 60,   // 7-day expiration
  path: '/',                  // Available site-wide
});
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,              // Unique index
  password: String,           // Hashed (not selected by default)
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
  status: String,             // Enum: TODO, IN_PROGRESS, DONE
  userId: ObjectId,           // Reference to User (indexed)
  createdAt: Date,
  updatedAt: Date
}

// Indexes:
// - userId + createdAt (for pagination)
// - userId + status (for filtering)
```

## API Endpoint Structure

### Pattern
```
HTTP METHOD  /api/[resource]/[action]?[query_params]
```

### Examples
```
POST   /api/auth?action=register           # Register user
POST   /api/auth?action=login              # Login user
GET    /api/auth/check                     # Verify authentication
POST   /api/auth/logout                    # Clear auth cookie

GET    /api/tasks                          # List tasks (with filters)
POST   /api/tasks                          # Create task
GET    /api/tasks/:id                      # Get single task
PUT    /api/tasks/:id                      # Update task
DELETE /api/tasks/:id                      # Delete task
```

## Error Handling Strategy

### Client Error Codes
- `400`: Validation failure, missing required fields
- `401`: Unauthorized, invalid/missing token
- `404`: Resource not found
- `409`: Conflict, e.g., email already exists

### Server Error Codes
- `500`: Unexpected server error
- Logged to console for debugging

### Error Response Format
```json
{
  "error": "Error message",
  "details": []  // Optional validation details
}
```

## Performance Optimizations

### 1. **Database Indexing**
- User email (unique, indexed)
- Task userId + createdAt (for sorting/pagination)
- Task userId + status (for filtering)

### 2. **API Pagination**
- Default limit: 10 items
- Max limit: 50 items
- Skip-take pagination for MongoDB

### 3. **Query Optimization**
- Select specific fields from database
- Index usage for common queries
- Lean queries for read-only operations

### 4. **Frontend Optimization**
- Component lazy loading
- Image optimization (Next.js Image)
- CSS optimization with Tailwind
- Bundle size: ~128KB first load

## Deployment Architecture

### Vercel Deployment
```
GitHub Repository
       ↓
Vercel CI/CD
       ↓
Build (npm run build)
       ↓
Edge Network Distribution
       ↓
Live Application
```

### Environment Setup
- **Development**: .env.local
- **Production**: Vercel Environment Variables
- **Database**: MongoDB Atlas (cloud)

## Security Best Practices Implemented

✅ **Authentication**: JWT with secure cookies
✅ **Authorization**: User-scoped data access
✅ **Encryption**: AES for sensitive data
✅ **Validation**: Zod schema validation
✅ **SQL Injection Prevention**: Mongoose ORM parameterized queries
✅ **XSS Protection**: React auto-escaping
✅ **CSRF Protection**: SameSite cookie flag
✅ **Secure Headers**: HttpOnly, Secure, SameSite cookies
✅ **Environment Secrets**: Not hardcoded, from .env
✅ **Password Hashing**: Bcryptjs with salt rounds
✅ **HTTPS**: Vercel automatic SSL/TLS
✅ **Rate Limiting**: Can be added via middleware

## Scalability Considerations

### Current Limitations
- No caching layer
- No message queue
- No load balancing
- No database replication

### Future Enhancements
- Redis caching for frequently accessed tasks
- Pagination optimization for large datasets
- Database query caching
- CDN for static assets
- Database snapshots/backups
- Monitoring and alerting

## Monitoring & Logging

### Available Monitoring
- **Vercel Analytics**: Real-time logs, response times
- **MongoDB Atlas**: Database metrics, connection count
- **Console Logging**: Error tracking

### Recommended Additions
- Sentry for error tracking
- LogRocket for session replay
- DataDog for comprehensive monitoring
- Custom analytics dashboard

## Testing Strategy

### Manual Testing
- Registration/Login flow
- Task CRUD operations
- Search and filtering
- Authorization checks

### Automated Testing (Recommended)
- Unit tests for utilities
- Integration tests for API routes
- E2E tests for user flows

## Conclusion

This architecture provides:
- Clear separation of concerns
- Security-first design
- Scalable structure
- Easy to understand and maintain
- Production-ready code
- Comprehensive documentation

For questions about specific components, refer to the inline comments in the source code.
