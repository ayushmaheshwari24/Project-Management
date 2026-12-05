## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB instance (local or MongoDB Atlas)

### Installation

1. Clone the repository:

    git clone https://github.com/ayushmaheshwari24/Project-Management.git
    cd Project-Management

2. Install dependencies:

    npm install

3. Configure environment variables:

    cp .env.example .env

   Update `.env` with your MongoDB connection string, JWT secrets, and SMTP credentials.

4. Start the development server:

    npm run dev

## API Modules

Base URL: `/api/v1`

- `/healthcheck` — Server health verification
- `/auth` — User registration, email verification, login/logout, JWT refresh tokens, and password reset
- `/projects` — Project CRUD and role-based team member management (`admin`, `project_admin`, `member`)
- `/tasks` — Task lifecycle tracking, Multer file attachments, and subtask management
- `/notes` — Admin-managed project notes and announcements