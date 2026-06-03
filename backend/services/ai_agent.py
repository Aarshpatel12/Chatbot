import pandas as pd
from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

# All 15 sheets in the CA Office spreadsheet
SHEET_NAMES = [
    "Important",
    "Appeals",
    "RTI Appeal",
    "Mattewara",
    "Visits",
    "Court Precedents",
    "References",
    "Priority",
    "Regularisation",
    "Grievances",
    "Court Cases",
    "Amnesty Details",
    "Urgent",
    "Office Planner",
    "Meetings",
]

def _df_to_text(df: pd.DataFrame, sheet_name: str, max_rows: int = 60) -> str:
    """Convert a DataFrame to compact text for LLM context."""
    if df.empty:
        return f"[{sheet_name}]: No data.\n"
    total_rows = len(df)
    sample = df.head(max_rows)
    lines = [f"=== Sheet: {sheet_name} ({total_rows} rows total) ==="]
    lines.append(" | ".join(str(c) for c in sample.columns))
    for _, row in sample.iterrows():
        lines.append(" | ".join(str(v) for v in row.values))
    if total_rows > max_rows:
        lines.append(f"... and {total_rows - max_rows} more rows not shown.")
    return "\n".join(lines)


def ask_gemini_agent(excel_data, user_message: str) -> dict:
    """Answer a natural-language question about the CA Office spreadsheet using Gemini."""
    # Load all available sheets with fuzzy name matching
    context_blocks = []
    for name in SHEET_NAMES:
        matched = next(
            (s for s in excel_data.sheet_names if s.strip().lower() == name.strip().lower()),
            None
        )
        if matched:
            df = pd.read_excel(excel_data, sheet_name=matched)
            df = df.dropna(how="all").fillna("")
            context_blocks.append(_df_to_text(df, name))

    all_context = "\n\n".join(context_blocks)

    prompt = f"""You are an intelligent AI assistant for a government Chief Administrator (CA) office in India.
You have been given data from {len(context_blocks)} sheets of the office's Google Spreadsheet.

SPREADSHEET DATA:
{all_context}

INSTRUCTIONS:
- Answer the user's question using ONLY the data provided above.
- Be concise, accurate, and helpful.
- If counting rows, do so carefully using the data shown.
- If data spans multiple sheets, combine information as needed.
- If you cannot find the answer in the data, say so clearly.
- Format your answer clearly. Use bullet points or numbered lists when listing multiple items.

USER QUESTION: {user_message}

ANSWER:"""

    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    response = client.models.generate_content(
        model="gemini-2.0-flash",
        contents=prompt
    )
    return {"output": response.text}