from flask import Flask, render_template, request, jsonify, send_file
from scanner.engine import assess
from scanner.storage import save_report, get_report, list_reports
from config import HOST, PORT, REPORT_DIR
from io import BytesIO
import json

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 1024 * 1024

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/health")
def health():
    return jsonify(status="ok", version="3.0.0")

@app.post("/api/scan")
def scan():
    data = request.get_json(silent=True) or {}
    if data.get("authorized") is not True:
        return jsonify(error="Confirm that you own this target or have written authorization."), 403
    try:
        report = assess(data.get("target", ""), data.get("profile", "passive"))
        save_report(report)
        return jsonify(report)
    except ValueError as exc:
        return jsonify(error=str(exc)), 400
    except Exception:
        app.logger.exception("assessment failed")
        return jsonify(error="Assessment failed. Check the target and local network connection."), 500

@app.get("/api/history")
def history():
    return jsonify(list_reports())

@app.get("/api/report/<scan_id>.json")
def download(scan_id):
    report = get_report(scan_id)
    if not report:
        return jsonify(error="Report not found."), 404
    raw = json.dumps(report, ensure_ascii=False, indent=2).encode("utf-8")
    return send_file(BytesIO(raw), mimetype="application/json", as_attachment=True,
                     download_name=f"nighthawk-{scan_id}.json")

if __name__ == "__main__":
    print(f"NIGHTHAWK-X 3.0.0 | http://{HOST}:{PORT}")
    app.run(host=HOST, port=PORT, debug=False)
