import pandas as pd
import requests
from io import BytesIO

SHEET_ID = "1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt"
EXPORT_URL = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=xlsx"
# https://docs.google.com/spreadsheets/d/1eaz_35ErdyUIz-TxAe37b-cI-qRlL7rt/edit?gid=351623706#gid=351623706

def get_live_data():
    """Fetches the latest Excel file from Google Sheets into memory."""
    response = requests.get(EXPORT_URL)
    if response.status_code == 200:
        return pd.ExcelFile(BytesIO(response.content))
    else:
        raise Exception(f"Failed to fetch data. Status code: {response.status_code}")