from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import pandas as pd

from services.google_sheets import get_live_data
from services.ai_agent import ask_gemini_agent

app = FastAPI()

# CORS must be added BEFORE any exception handlers
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=False,
)

# Global exception handler that ALWAYS includes CORS headers
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc)},
        headers={"Access-Control-Allow-Origin": "*"},
    )

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail},
        headers={"Access-Control-Allow-Origin": "*"},
    )

class ChatRequest(BaseModel):
    message: str

@app.get("/api/sheet/{sheet_name}")
def get_sheet_data(sheet_name: str):
    """Dynamic Route: Fetches any sheet requested by the React frontend."""
    try:
        excel_data = get_live_data()

        # Handle slight name mismatches (e.g. "Amnesty Details " with trailing space)
        if sheet_name not in excel_data.sheet_names:
            matched_name = next(
                (name for name in excel_data.sheet_names
                if sheet_name.strip().lower() == name.strip().lower()),
                None
            )
            if not matched_name:
                raise HTTPException(status_code=404, detail=f"Sheet '{sheet_name}' not found.")
            sheet_name = matched_name

        df = pd.read_excel(excel_data, sheet_name=sheet_name)
        df = df.dropna(how="all")
        df = df.fillna("")
        return df.to_dict(orient="records")

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
def chat_with_data(request: ChatRequest):
    """AI Route: Natural language queries via Gemini."""
    try:
        excel_data = get_live_data()
        response = ask_gemini_agent(excel_data, request.message)
        return {"reply": response["output"]}
    except Exception as e:
        error_msg = str(e)
        # Provide a friendly message for quota errors
        if "RESOURCE_EXHAUSTED" in error_msg or "429" in error_msg:
            raise HTTPException(
                status_code=429,
                detail="The AI quota has been exceeded for today. Please try again after midnight (Pacific Time) when the free-tier quota resets."
            )
        raise HTTPException(status_code=500, detail=error_msg)
      