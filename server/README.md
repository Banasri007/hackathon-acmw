# SHG Platform Backend API

This is the backend server for the SHG (Self-Help Group) Platform. It provides RESTful API endpoints to manage member data, loans, and dashboard statistics.

## Getting Started

### Installation

Install dependencies:
```bash
npm install
```

### Running the Server

Start the backend server:
```bash
npm run dev:server
```

The server will run on `http://localhost:3001`

### Running Both Frontend and Backend

To run both the frontend and backend together:
```bash
npm run dev:all
```

## API Endpoints

### Health Check
- **GET** `/api/health`
  - Returns server status and data load information
  - Response: `{ status: 'ok', dataLoaded: true, memberCount: 20 }`

### Members

- **GET** `/api/members`
  - Get all members
  - Query params: `shgName` (optional) - Filter by SHG name
  - Response: Array of member objects

- **GET** `/api/members/:id`
  - Get a specific member by ID
  - Response: Member object or 404 if not found

- **GET** `/api/members/shg/:shgName`
  - Get all members belonging to a specific SHG
  - Response: Array of member objects

### Loans

- **GET** `/api/loans`
  - Get all loans (members with active or closed loans)
  - Query params: `shgName` (optional) - Filter by SHG name
  - Response: Array of loan objects

### Dashboard

- **GET** `/api/dashboard/stats`
  - Get dashboard statistics
  - Query params: `shgName` (optional) - Filter by SHG name
  - Response: `{ totalMembers, totalSavings, activeLoans, avgAttendance }`

### SHGs

- **GET** `/api/shgs`
  - Get all unique SHG names
  - Response: Array of SHG name strings

## Data Structure

### Member Object
```json
{
  "id": "SHG001",
  "memberID": "SHG001",
  "name": "Sita Devi",
  "age": 34,
  "shgName": "Shakti Mahila SHG",
  "role": "President",
  "attendance": 96,
  "savings": 18500,
  "loanStatus": "Active",
  "loanAmount": 50000,
  "emiStatus": "On Time",
  "joinDate": "2023-01-15"
}
```

### Loan Object
```json
{
  "id": "SHG001",
  "memberID": "SHG001",
  "memberName": "Sita Devi",
  "role": "President",
  "loanAmount": 50000,
  "loanStatus": "Active",
  "emiStatus": "On Time",
  "loanDate": "2023-01-15",
  "shgName": "Shakti Mahila SHG"
}
```

## Notes

- The server uses in-memory data storage (parsed from CSV)
- Data is loaded on server startup
- All endpoints support CORS for frontend integration
- The frontend is configured to proxy API requests through Vite

