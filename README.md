# Strength in Numbers – Women SHG Digital Platform

A lightweight web platform designed to digitally manage **Women Self-Help Groups (SHGs)**. The system demonstrates how SHG activities such as member management, savings tracking, loan monitoring, meeting records, and performance insights can be organized through a simple dashboard interface.

This project was developed as a **hackathon prototype** to simulate SHG operations using synthetic data.

---

## Key Features

**SHG Dashboard**

* Overview of total members, total savings, active loans, and average attendance
* Quick summary cards for group-level metrics

**Member Management**

* Displays member details within each SHG
* Tracks roles such as President, Treasurer, Secretary, and Member
* Shows attendance percentage and savings contribution

**Savings & Attendance Tracking**

* View savings contributions of individual members
* Attendance indicators to monitor participation

**Loan Management**

* Track loan status for members
* Displays loan amount and repayment status
* Highlights delayed EMIs for quick identification

**Meeting Records**

* Displays meeting details including agenda, attendance, and decisions

**Notifications**

* Displays system updates such as meeting reminders and loan updates

**Reports**

* SHG-wise summary including savings totals, loan counts, and attendance averages

**Insights Dashboard**

* Calculates a simple SHG performance score based on attendance and loan repayment trends

---

## Tech Stack

Frontend:

* HTML
* CSS
* JavaScript

Data Handling:

* CSV-based dataset loaded and processed using JavaScript

The application runs entirely on the client side and does not require a backend server.

---

## Project Structure

```
project-root
│
├── index.html
├── login.html
├── shg-select.html
│
├── dashboard.html
├── members.html
├── savings.html
├── loans.html
├── meetings.html
├── notifications.html
├── reports.html
├── insights.html
│
├── css/
│   ├── main.css
│   └── dashboard.css
│
├── js/
│   ├── csvLoader.js
│   ├── dataService.js
│   ├── dashboard.js
│   ├── members.js
│   ├── loans.js
│   ├── reports.js
│   └── insights.js
│
├── data/
│   └── shg_members.csv
```

---

## Dataset

The platform uses a **synthetic dataset of 20 SHG members** across five groups:

* Shakti Mahila SHG
* Ujjwala SHG
* Pragati SHG
* Saraswati SHG
* Nirmala SHG

Each record contains:

* Member information
* Role within the SHG
* Attendance percentage
* Savings contribution
* Loan details and EMI status

The dataset is stored in:

```
data/shg_members.csv
```

---

## Running the Project

1. Clone or download the repository
2. Keep the folder structure unchanged
3. Open `index.html` in a browser

The platform will load the CSV dataset and populate dashboards automatically.

---

## Notes

* The project focuses on demonstrating **data organization and dashboard visualization for SHG management**.
* All data used is synthetic and intended for demonstration purposes.
