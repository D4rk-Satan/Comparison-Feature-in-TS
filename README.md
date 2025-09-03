# 🚗 Ride-Sharing Proxy Server

A minimal TypeScript proxy server for ride-sharing services comparison and UpHail integration.

## 🚀 Features

- **Health Check** - Server status endpoint
- **Price Comparison** - Compare Uber and Lyft prices with dynamic pricing
- **UpHail Proxy** - Proxy requests to UpHail with mock data support
- **TypeScript** - Full TypeScript support with type safety
- **Minimal Dependencies** - Only essential packages included

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/REPO_NAME.git
cd REPO_NAME
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Usage

### Development Mode
```bash
npm run dev
```
Server will start on `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

## 📡 API Endpoints

### Health Check
```
GET /health
```
Returns server status

### Price Comparison
```
GET /compare?from=location1&to=location2
```
Returns dynamic pricing for Uber and Lyft

**Example Response:**
```json
{
  "from": "downtown",
  "to": "airport",
  "services": [
    {"name": "Uber", "price": 12.5},
    {"name": "Lyft", "price": 11.8}
  ]
}
```

### UpHail Proxy
```
GET /proxy/uphail/rides?from=location1&to=location2
```
Returns mock UpHail ride data

**Example Response:**
```json
{
  "service": "UpHail",
  "path": "rides",
  "method": "GET",
  "query": {"from": "location1", "to": "location2"},
  "data": {
    "rides": [
      {
        "id": "uphail_001",
        "type": "Standard",
        "price": 15.50,
        "eta": "8 minutes",
        "driver": "John Doe",
        "rating": 4.8
      }
    ],
    "timestamp": "2025-09-03T15:04:35.287Z",
    "status": "success"
  }
}
```

## 🔧 Configuration

- **Port**: Set `PORT` environment variable (default: 3000)
- **UpHail Integration**: Currently uses mock data. Replace with real API when credentials are available.

## 📦 Dependencies

- **express** - Web framework
- **axios** - HTTP client
- **typescript** - TypeScript compiler
- **ts-node** - TypeScript execution

## 🚀 Deployment

### Railway
```bash
# Deploy to Railway
railway deploy
```

### Heroku
```bash
# Deploy to Heroku
git push heroku main
```

### Vercel
```bash
# Deploy to Vercel
vercel --prod
```

## 📝 License

MIT License
