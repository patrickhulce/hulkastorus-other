# User API Routes Test Examples

These are example requests you can use to test the user API routes manually or with tools like curl, Postman, or Insomnia.

## Prerequisites

1. Start the development server: `npm run dev`
2. The server should be running on `http://localhost:3000`

## Test Cases

### 1. Create a new user (POST /api/v1/users)

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "inviteCode": "WELCOMETOTHEPARTYPAL"
  }'
```

**Expected Response (201):**
```json
{
  "message": "User created successfully",
  "data": {
    "user": {
      "id": "abc123def456",
      "email": "test@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "isEmailVerified": false,
      "createdAt": "2025-01-01T12:00:00.000Z"
    },
    "rootDirectory": {
      "id": "dir123def456",
      "fullPath": "/"
    },
    "defaultApiKey": {
      "id": "key123def456",
      "label": "default-key",
      "key": "hulk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      "permissions": "ALL"
    }
  }
}
```

### 2. Create user with invalid invite code (should fail)

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test2@example.com",
    "password": "password123",
    "firstName": "Jane",
    "lastName": "Doe",
    "inviteCode": "INVALID_CODE"
  }'
```

**Expected Response (400):**
```json
{
  "error": "Invalid invite code"
}
```

### 3. Get user by ID (GET /api/v1/users/:id)

```bash
# Replace USER_ID with actual user ID from create response
curl -X GET http://localhost:3000/api/v1/users/USER_ID
```

**Expected Response (200):**
```json
{
  "data": {
    "id": "abc123def456",
    "email": "test@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "isEmailVerified": false,
    "createdAt": "2025-01-01T12:00:00.000Z",
    "updatedAt": "2025-01-01T12:00:00.000Z"
  }
}
```

### 4. Update user (PUT /api/v1/users/:id)

```bash
# Replace USER_ID with actual user ID
curl -X PUT http://localhost:3000/api/v1/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Johnny",
    "lastName": "Smith"
  }'
```

**Expected Response (200):**
```json
{
  "message": "User updated successfully",
  "data": {
    "id": "abc123def456",
    "email": "test@example.com",
    "firstName": "Johnny",
    "lastName": "Smith",
    "isEmailVerified": false,
    "createdAt": "2025-01-01T12:00:00.000Z",
    "updatedAt": "2025-01-01T12:05:00.000Z"
  }
}
```

### 5. Delete user (DELETE /api/v1/users/:id)

```bash
# Replace USER_ID with actual user ID
curl -X DELETE http://localhost:3000/api/v1/users/USER_ID
```

**Expected Response (200):**
```json
{
  "message": "User deleted successfully",
  "data": {
    "deletedUser": {
      "id": "abc123def456",
      "email": "test@example.com",
      "firstName": "Johnny",
      "lastName": "Smith"
    },
    "deletedCounts": {
      "files": 0,
      "directories": 1,
      "apiKeys": 1
    }
  }
}
```

### 6. Get non-existent user (should fail)

```bash
curl -X GET http://localhost:3000/api/v1/users/non-existent-id
```

**Expected Response (404):**
```json
{
  "error": "User not found"
}
```

### 7. Create user with missing fields (should fail)

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "incomplete@example.com"
  }'
```

**Expected Response (400):**
```json
{
  "error": "Missing required fields: email, password, firstName, lastName, inviteCode"
}
```

### 8. Create duplicate user (should fail)

```bash
# Try to create user with same email as step 1
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Duplicate",
    "lastName": "User",
    "inviteCode": "WELCOMETOTHEPARTYPAL"
  }'
```

**Expected Response (409):**
```json
{
  "error": "User with this email already exists"
}
```

## Testing Notes

1. **Database Required**: These tests require a working Neon PostgreSQL database connection.
2. **Environment Variables**: Make sure you have a valid `DATABASE_URL` in your `.env.local` file.
3. **Migrations**: Run `npx prisma migrate dev` to create the database tables.
4. **Clean Up**: Remember to clean up test data after testing.

## Production Considerations

In the current "barebones" implementation:
- ✅ No authentication required (as specified in task)
- ✅ No input validation beyond required fields
- ✅ No email verification required
- ✅ Password is properly hashed with bcrypt
- ✅ User creation includes default directory and API key
- ✅ Proper error handling and HTTP status codes
- ✅ Database transactions ensure data consistency
