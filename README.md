# AgriPredict - Full Stack Pest Intelligence System

This is the complete AgriPredict pest intelligence system with a FastAPI backend and React frontend.

## Project Structure

```
Pest_Outbreaks_22/
├── backend/              # FastAPI backend
│   ├── app/
│   │   └── main.py      # Main API endpoints
│   └── requirements.txt  # Python dependencies
└── frontend/            # React TypeScript frontend
    ├── public/
    ├── src/
    │   ├── api/         # API service layer
    │   ├── pages/       # Page components
    │   ├── components/  # Reusable components
    │   ├── App.tsx      # Main app component
    │   └── index.tsx    # Entry point
    └── package.json     # Frontend dependencies
```

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Add CORS support to main.py (already included in latest version)

5. Start the backend server:
```bash
uvicorn app.main:app --reload
```

Backend will run on: `http://localhost:8000`

## Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API URL (if needed):
Edit `.env` file and set:
```
REACT_APP_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm start
```

Frontend will run on: `http://localhost:3000`

## Features

### Dashboard
- Real-time weather monitoring (Temperature, Humidity, Rainfall, Wind)
- Live pest prediction based on current conditions
- Temperature & Humidity trend visualization
- AI risk prediction with confidence scores
- Smart recommendations for pest management

### AI Brain
- Neural pathology engine (Neural Core v3.2)
- Leaf image scanning for pest detection
- AI assistant chat for pest management advice
- Deep learning analysis of plant health
- Chlorophyll density analysis

### Prediction
- Crop-based pest prediction
- Multiple pest type analysis (Aphid, Armyworm, Locust, Whitefly)
- Confidence scores and risk levels
- Organic and inorganic control recommendations
- Current weather conditions display

### Field Map
- Visual representation of field conditions
- Pest distribution mapping

### Alerts
- Real-time pest alerts
- Weather warnings
- System alerts and notifications

### Analytics
- Pest distribution analytics
- Model accuracy trends
- Historical prediction data
- Performance metrics

## API Endpoints

### Predict Pest
```bash
POST /predict
{
  "temperature": 22.94,
  "humidity": 78,
  "rainfall": 0,
  "wind": 5.004,
  "location": "Tipur, Karnataka",
  "lat": 13.476,
  "lng": 75.813
}
```

### Get Prediction History
```bash
GET /history?limit=10
```

## Technologies Used

### Backend
- FastAPI
- Uvicorn
- Scikit-learn (ML models)
- XGBoost
- NumPy
- Supabase (Database)
- Python-dotenv

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Recharts (Data visualization)
- Axios (HTTP client)
- Lucide React (Icons)
- React Router (Navigation)

## Environment Variables

### Backend (.env)
```
PROJECT_URL=your_supabase_url
API_KEY=your_supabase_key
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

## Running the Full Stack

1. **Terminal 1 - Backend:**
```bash
cd backend
.venv\Scripts\activate  # or source .venv/bin/activate
uvicorn app.main:app --reload
```

2. **Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

3. Open `http://localhost:3000` in your browser

## Features Coming Soon

- Real-time field map with GPS tracking
- Advanced image recognition with computer vision
- Mobile app for field monitoring
- SMS/Email alerts
- Historical data analysis
- Multi-field support
- User authentication and profiles

## License

Proprietary - AgriPredict 2024
