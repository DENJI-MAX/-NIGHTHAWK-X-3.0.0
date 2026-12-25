import sqlite3, json
from config import DB_PATH, DATA_DIR

def connect():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DB_PATH, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("""CREATE TABLE IF NOT EXISTS reports (
        scan_id TEXT PRIMARY KEY, created_at TEXT NOT NULL, target TEXT NOT NULL,
        risk TEXT NOT NULL, data TEXT NOT NULL)""")
    return db

def save_report(report):
    with connect() as db:
        db.execute("INSERT OR REPLACE INTO reports VALUES (?,?,?,?,?)",
          (report["scan_id"], report["created_at"], report["target"],
           report["overall_risk"], json.dumps(report, ensure_ascii=False)))

def get_report(scan_id):
    with connect() as db:
        row = db.execute("SELECT data FROM reports WHERE scan_id=?", (scan_id,)).fetchone()
        return json.loads(row["data"]) if row else None

def list_reports():
    with connect() as db:
        rows = db.execute("SELECT scan_id,created_at,target,risk,data FROM reports ORDER BY created_at DESC LIMIT 100").fetchall()
        result = []
        for row in rows:
            payload = json.loads(row["data"])
            result.append({
                "scan_id": row["scan_id"], "created_at": row["created_at"],
                "target": row["target"], "risk": row["risk"],
                "finding_count": len(payload.get("findings", []))
            })
        return result
