
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from agent_graph import HousingDecisionAgent
import os

app = FastAPI(title="Bangalore Housing Agent API")

class UserRequest(BaseModel):
    salary: float
    budget: float
    office: str
    current_rent: float = 0

@app.post("/decide")
async def get_decision(req: UserRequest):
    api_key = os.getenv("API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="API Key not configured")
    
    agent = HousingDecisionAgent(api_key)
    try:
        decision = agent.run(req.dict())
        return decision
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
