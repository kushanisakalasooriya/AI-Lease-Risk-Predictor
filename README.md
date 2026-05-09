# AI Lease Risk Predictor

A full-stack application that predicts whether a leasing customer may become a future payment defaulter. The backend computes a rule-based risk score and asks **OpenAI** to generate a professional explanation; the frontend renders the result as a beautiful dashboard with charts and AI insights.

```
Frontend (Next.js + TS + Tailwind + shadcn-style + Recharts)
        │  HTTPS / JSON
        ▼
Backend  (ASP.NET Core 7 Web API)
        │
        ├── Risk Engine        (rule-based scoring)
        ├── OpenAI Integration (explanation)
        └── EF Core + PostgreSQL
```

---

## 📁 Project Structure

```
AI Lease Risk Predictor/
├── backend/                 # ASP.NET Core 7 Web API
│   ├── Controllers/
│   ├── Services/
│   ├── Repositories/
│   ├── Models/
│   ├── DTOs/
│   ├── Database/
│   ├── Program.cs
│   └── appsettings.json
│
├── frontend/                # Next.js 14 (App Router) + TS + Tailwind
│   ├── app/
│   │   ├── dashboard/
│   │   ├── customers/new/
│   │   └── risk-analysis/[id]/
│   ├── components/
│   │   ├── forms/
│   │   ├── dashboard/
│   │   ├── charts/
│   │   ├── ai/
│   │   └── ui/              # shadcn-style primitives
│   └── services/api.ts
│
├── docker-compose.yml       # PostgreSQL + pgAdmin (optional)
└── README.md
```

---

## 🚀 Quick Start

### 1. Prerequisites

| Tool       | Version     |
|------------|-------------|
| .NET SDK   | 7.0+        |
| Node.js    | 18.18+ / 20+ |
| PostgreSQL | 14+         |
| OpenAI key | sk-...      |

### 2. Database

The easiest way:

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5432` (db: `lease_risk`, user: `postgres`, pwd: `postgres`).

Otherwise, create a database manually and update `backend/appsettings.json`.

### 3. Backend

```bash
cd backend
dotnet restore
dotnet ef database update          # applies migrations
dotnet run
```

API will be available at **http://localhost:5080**.

Set your OpenAI key (one of the following):

```bash
# PowerShell
$env:OpenAI__ApiKey = "sk-..."

# bash
export OpenAI__ApiKey="sk-..."
```

> If no key is provided, the backend falls back to a deterministic local explanation so the app keeps working.

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**.

By default the frontend talks to `http://localhost:5080`. Override via `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5080
```

---

## 🔌 API Endpoints

| Method | Route                             | Description                          |
|--------|-----------------------------------|--------------------------------------|
| POST   | `/api/customers`                  | Create customer + compute risk       |
| GET    | `/api/customers`                  | List all customers                   |
| GET    | `/api/customers/{id}`             | Get a single customer                |
| GET    | `/api/risk-analysis/{id}`         | Risk score + AI explanation          |
| GET    | `/api/dashboard`                  | Aggregated counts + chart data       |

### Example payload

```json
POST /api/customers
{
  "name": "John Doe",
  "nic": "199012345V",
  "occupation": "Engineer",
  "salary": 120000,
  "leaseAmount": 5000000,
  "monthlyInstallment": 85000,
  "missedPayments": 4,
  "averageDelayDays": 12,
  "existingLiabilities": 250000,
  "cribScore": 480
}
```

### Example response

```json
{
  "id": 1,
  "riskLevel": "High",
  "riskPercentage": 90,
  "aiExplanation": "Customer demonstrates repeated delayed payment behaviour..."
}
```

---

## 🧮 Risk Engine

Rule-based scoring (capped at 100):

| Rule                                      | Risk added |
|-------------------------------------------|-----------:|
| Missed payments > 3                       | +30        |
| Missed payments > 6                       | +10 extra  |
| Average delay days > 10                   | +20        |
| Average delay days > 20                   | +10 extra  |
| CRIB score < 500                          | +40        |
| CRIB score < 400                          | +10 extra  |
| Installment / salary > 0.5                | +15        |
| Existing liabilities / salary > 1.0       | +10        |

### Risk levels

| Score      | Level   |
|------------|---------|
| 0 – 29     | Low     |
| 30 – 59    | Medium  |
| 60 – 100   | High    |

---

## 🌐 Deployment

| Layer    | Recommended |
|----------|-------------|
| Frontend | Vercel      |
| Backend  | Render / Azure App Service |
| Database | Render PostgreSQL / Supabase |

---

## 📜 License

MIT
