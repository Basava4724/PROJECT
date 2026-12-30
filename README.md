# Smart Exam Allocator

A web-based examination management system designed to simplify and automate exam scheduling, classroom allocation, faculty invigilation assignment, and scheduling conflict detection.

Smart Exam Allocator aims to help educational institutions manage examination activities efficiently by optimizing resource allocation, balancing faculty workloads, and improving transparency in the examination process.

## Features

### Admin Module
- Secure administrator authentication.
- Dashboard displaying examination-related information.
- Add, update, view, and manage classrooms.
- Manage faculty information and availability.
- Create and manage examination schedules.
- Allocate invigilators to examination sessions.
- Detect scheduling and resource allocation conflicts.
- Generate examination allocation reports.

### Faculty Module
- Faculty authentication.
- View assigned invigilation duties.
- Access examination schedules.
- View allocated classrooms and examination details.
- Check previous invigilation assignments.

### Smart Allocation Features
- Automated invigilation allocation.
- Scheduling conflict detection.
- Classroom allocation based on availability and capacity.
- Faculty workload balancing.
- Resource utilization optimization.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- HTML5
- CSS3

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Git
- GitHub

## Project Structure

```text
SmartExamAllocator/
│
├── src/
│   ├── components/
│   ├── data/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── sql/
│   ├── schema.sql
│   └── sample_data.sql
│
├── public/
│
├── package.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/smart-exam-allocator.git
```

### 2. Navigate to the Project Directory

```bash
cd smart-exam-allocator
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Database Configuration

1. Install and configure MySQL.
2. Create the project database:

```sql
CREATE DATABASE smart_exam_allocator;
```

3. Import the database files:

   - `schema.sql`
   - `sample_data.sql`

4. Configure the database connection using the appropriate backend configuration.

**Note:** Database connectivity requires a backend or another supported database integration. Do not expose database credentials in frontend code or public repositories.

## User Roles

### Administrator
- Manage examination schedules.
- Maintain faculty records.
- Manage classroom information.
- Allocate invigilators.
- Identify and resolve scheduling conflicts.
- Generate allocation reports.

### Faculty
- Access the faculty portal.
- View assigned invigilation duties.
- Check examination schedules.
- View classroom allocations.
- Review duty history.

## System Modules

The application is organized into the following modules:

1. Authentication and Authorization
2. Admin Dashboard
3. Faculty Management
4. Classroom Management
5. Examination Scheduling
6. Invigilator Allocation
7. Conflict Detection
8. Report Generation
9. Smart Allocation Module

## Screenshots

Screenshots of the application's interface can be added here to demonstrate its functionality.

Suggested screenshots:

- Login Page
- Admin Dashboard
- Faculty Portal
- Examination Scheduling
- Invigilator Allocation
- Conflict Detection
- Allocation Reports

## Future Enhancements

- Automated email notifications for faculty.
- PDF report generation and downloading.
- Examination attendance tracking.
- QR-code-based verification.
- Mobile application support.
- Multi-institution support.
- Cloud deployment and scalability improvements.

## Contributing

Contributions are welcome!

If you would like to contribute:

1. Fork this repository.
2. Create a new feature branch.
3. Implement your changes.
4. Commit your changes with a meaningful commit message.
5. Push your branch to your fork.
6. Open a Pull Request describing your contribution.

Please ensure that your changes follow the project's coding standards and existing structure.

## License

This project is developed for educational purposes.

A formal open-source license can be added to define the permissions and conditions for using, modifying, and distributing this project.

## Developed By

**Basava Reddy, Athmi-S, and Lahari**

Sahyadri College of Engineering and Management  
Department of Computer Science and Engineering (Artificial Intelligence and Machine Learning)

## Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

Your support and contributions are appreciated!
