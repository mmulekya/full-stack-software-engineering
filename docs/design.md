# Umoja Community — System Design Document

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that interest me.
2. As a visitor, I want to search communities by name so that I can quickly find a specific community.
3. As a registered user, I want to create a community so that I can bring people with shared interests together.
4. As a member, I want to view community details so that I can understand its purpose and activities.
5. As a member, I want to join a community so that I can participate in its activities.
6. As a member, I want to create posts so that I can share information and ideas with other members.
7. As a member, I want to comment on posts so that I can participate in discussions.
8. As an administrator, I want to manage communities and users so that the platform remains safe and organized.

## 2. Roles

### Admin (Administrator)

The Admin manages and oversees the platform.

Responsibilities:
- Create, update, and delete communities.
- Manage registered users.
- Monitor community activities.
- Moderate posts and comments.
- Manage membership when necessary.

### Member

A Member is a registered user who participates in communities.

Responsibilities:

- View available communities.
- Search for communities.
- Join and leave communities.
- Create posts within communities.
- Comment on posts.
- Update their own profile.

## 3. Entities

The platform has five core entities.

### 3.1 User

Represents a person registered on Umoja Community.

Fields:
- `id`: Unique identifier.
- `name`: User's full name.
- `email`: User's email address.
- `password`: Hashed password.
- `role`: User's role (Admin or Member).
- `createdAt`: Date and time the account was created.

### 3.2 Community

Represents a group created around a shared interest or purpose.

Fields:
- `id`: Unique identifier.
- `name`: Community name.
- `description`: Explanation of the community.
- `type`: Community category or type.
- `createdAt`: Date and time the community was created.

### 3.3 Membership

Connects users to the communities they join.

Fields:
- `id`: Unique identifier.
- `userId`: ID of the user.
- `communityId`: ID of the community.
- `joinedAt`: Date and time the user joined.
- `status`: Membership status (active or pending).

### 3.4 Post

Represents content shared within a community.

Fields:
- `id`: Unique identifier.
- `communityId`: ID of the community.
- `userId`: ID of the author.
- `content`: Text content of the post.
- `createdAt`: Date and time the post was created.

### 3.5 Comment

Represents a response to a post.

Fields:
- `id`: Unique identifier.
- `postId`: ID of the post.
- `userId`: ID of the author.
- `content`: Text of the comment.
- `createdAt`: Date and time the comment was created.

## 4. API

The API uses REST principles and HTTP methods to allow the frontend to communicate with the backend.

All API routes use the global `/api` prefix.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/communities` | Retrieve all communities. |
| GET | `/api/communities?search=technology` | Search communities by name. |
| GET | `/api/communities/:id` | Retrieve one community by ID. |
| POST | `/api/communities` | Create a new community. |
| GET | `/api/users` | Retrieve users. |
| GET | `/api/posts` | Retrieve posts. |
| POST | `/api/posts` | Create a post. |
| POST | `/api/comments` | Create a comment. |
| POST | `/api/communities/:id/members` | Join a community. |

### API Response and Error Handling

- `200 OK`: Request completed successfully.
- `201 Created`: A new community was created successfully.
- `400 Bad Request`: The request contains invalid data.
- `404 Not Found`: The requested community does not exist.
- `500 Internal Server Error`: An unexpected server error occurred.

### Initial Storage Strategy
During Week 1, communities will be stored in an in-memory array inside the CommunitiesService.

This means community data will be lost whenever the server restarts.

In a future development stage, MongoDB will replace the in-memory array while the controller continues using the service through the same interface.