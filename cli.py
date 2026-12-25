import argparse, json, sys
from scanner.engine import assess
from scanner.storage import save_report

def main():
    parser = argparse.ArgumentParser(description="NIGHTHAWK-X 3.0.0 safe web assessment")
    parser.add_argument("target", help="Public website you own or are authorized to assess")
    parser.add_argument("--profile", choices=["passive", "safe-active"], default="passive")
    parser.add_argument("--json", dest="output", help="Write JSON report")
    parser.add_argument("--confirm-authorized", action="store_true",
                        help="Confirm ownership or written permission")
    args = parser.parse_args()
    if not args.confirm_authorized:
        parser.error("Authorization confirmation is required.")
    try:
        report = assess(args.target, args.profile)
        save_report(report)
    except Exception as exc:
        print(f"Assessment error: {exc}", file=sys.stderr)
        raise SystemExit(2)
    print(f"NIGHTHAWK-X 3.0.0 | {report['target']}")
    print(f"Risk: {report['overall_risk']} | Score: {report['risk_score']}/100")
    for item in report["findings"]:
        print(f"[{item['severity']}] {item['title']} ({item['confidence']})")
    if args.output:
        with open(args.output, "w", encoding="utf-8") as handle:
            json.dump(report, handle, ensure_ascii=False, indent=2)
        print(f"Saved: {args.output}")

if __name__ == "__main__":
    main()
