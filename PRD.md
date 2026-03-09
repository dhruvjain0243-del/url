# Product Requirement Document (PRD)
**Project Name**: Link Analytics Shortener

## 📝 Problem Statement
Long, cumbersome URLs are difficult to share and impossible to track. Users need a reliable, fast, and visually appealing way to shorten links while gaining insights into their traffic. For businesses and creators, link analytics are critical for measuring engagement.

## 🏗 System Architecture
The application follows a standard decoupled Client-Server architecture:
- **Client (Frontend)**: A React Single Page Application (SPA) built with Vite and TailwindCSS. It fetches data dynamically via REST APIs and utilizes Framer Motion for premium UX bridging.
- **Server (Backend)**: An Express.js REST API that handles link routing, analytic increments, and data persistence.
- **Storage**: A portable JSON flat-file storage system for friction-less local and cloud deployment without external database dependencies. 

## ✨ Key Features
1. **URL Shortening**: Generates mathematically unique, short 6-character aliases using `nanoid`.
2. **Instant Redirection**: Low-latency routing layer that tracks metrics transparently before forwarding.
3. **Click Analytics Dashboard**: Real-time monitoring of engagement with overall link performance.
4. **Copy-to-Clipboard**: 1-click native clipboard integration.
5. **Data Persistence**: Fault-tolerant file-system persistence ensuring zero data-loss over reloads.

## 🗄 Database Design
Database: `links.json` (Flat File NoSQL Store)
```json
[
  {
    "id": "uuid_string",
    "original_url": "https://example.com/long-url",
    "short_code": "aB12cd",
    "click_count": 0,
    "created_at": "2024-03-09T10:00:00.000Z"
  }
]
```

## 📡 API Structure
| Endpoint | Method | Description |
|---|---|---|
| `/api/shorten` | `POST` | Accepts `{ url: string }`, returns short URL and code. |
| `/api/links` | `GET` | Returns an array of all shortened links sorted by creation time. |
| `/:shortCode` | `GET` | Increments analytics and redirects user to `original_url`. |

## 🚀 Deployment Strategy
- **Frontend**: Deployed to Vercel global Edge Network for sub-10ms TTFB routing and caching.
- **Backend**: Deployed to Render as a Node.js background worker handling redirect proxying.
- **Environment**: Cross-environment synchronization handled through `VITE_API_URL` and `BASE_URL` dot-env configurations.
