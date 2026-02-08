# Data Model: Todo AI Chatbot

## Overview
This document defines the data model for the Todo AI Chatbot application, focusing on the entities and their relationships that will be used in the Kubernetes deployment.

## Entities

### Task
**Description**: Represents a todo item in the system
**Fields**:
- id (UUID/string): Unique identifier for the task
- title (string): Title of the task
- description (string, optional): Detailed description of the task
- completed (boolean): Status indicating if the task is completed
- created_at (timestamp): Time when the task was created
- updated_at (timestamp): Time when the task was last updated
- owner_id (string, optional): Identifier for the user who owns the task (if user system is implemented)

**Validation Rules**:
- title is required and must be between 1-255 characters
- completed defaults to false
- created_at and updated_at are automatically managed by the system

**Relationships**:
- Belongs to a User (optional, depending on authentication implementation)

### User (Optional - if authentication is implemented)
**Description**: Represents a user of the system
**Fields**:
- id (UUID/string): Unique identifier for the user
- username (string): Username for the user
- email (string): Email address of the user
- created_at (timestamp): Time when the user account was created
- updated_at (timestamp): Time when the user account was last updated

**Validation Rules**:
- username is required and must be unique
- email is required and must be a valid email format
- created_at and updated_at are automatically managed by the system

**Relationships**:
- Has many Tasks

## State Transitions

### Task State Transitions
- Created: When a new task is added to the system
- Updated: When any property of the task is modified
- Completed: When the 'completed' field is set to true
- Deleted: When the task is removed from the system

## Database Schema

### Tasks Table
```
tasks (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  owner_id UUID REFERENCES users(id)
)
```

### Users Table (if authentication is implemented)
```
users (
  id UUID PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
)
```

## API Endpoints

### Task Management
- GET /api/tasks - Retrieve all tasks
- POST /api/tasks - Create a new task
- GET /api/tasks/{id} - Retrieve a specific task
- PUT /api/tasks/{id} - Update a specific task
- DELETE /api/tasks/{id} - Delete a specific task
- PATCH /api/tasks/{id}/toggle - Toggle task completion status

## Constraints
- All timestamps are stored in UTC
- Task titles must be unique per user (if user system is implemented)
- Soft deletes are used for tasks (using a deleted_at field) if recoverability is required