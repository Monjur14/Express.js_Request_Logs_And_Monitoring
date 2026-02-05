# Request Logging & Monitoring API
A simple **Express.js API** that logs incoming requests and keeps track of them in memory.  

This project is perfect for:
- How to log requests in Express
- Calculate response time
- Track client IP (IPv4 & IPv6)
- Store a **controlled number of logs** in memory
- Build realistic API endpoints for testing


## Features

- **Request logging middleware** (logs method, URL, headers, IP, and response time)
- **In-memory log storage** with a maximum of **1000 entries** (FIFO)
- Sample **User Management API** with 20000 pre-generated users
- **Pagination support** for fetching users
- Test endpoints to **spam requests** and verify memory limits


