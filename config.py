from pathlib import Path
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
REPORT_DIR = DATA_DIR / "reports"
DB_PATH = DATA_DIR / "nighthawk.sqlite3"
HOST = "127.0.0.1"
PORT = 5000
MAX_SCAN_SECONDS = 30
MAX_RESPONSE_BYTES = 600_000
