"""songs.json の事前チェック。本番データを入れたら、ビルド前に実行してください。
使い方: python validate.py
問題があれば一覧で表示し、終了コード 1 で終わります。
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
errors = []


def main():
    path = ROOT / "songs.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"[NG] songs.json が読み込めません: {e}")
        return 1

    if isinstance(data.get("songs"), list):
        songs = data["songs"]
    elif isinstance(data.get("sets"), list):
        songs = [s for st in data["sets"] for s in st.get("songs", [])]
        print("[注意] 旧形式（sets）です。songs 配列への移行をおすすめします")
    else:
        print("[NG] songs 配列がありません")
        return 1

    if not songs:
        errors.append("曲が1件もありません")

    ids = set()
    for s in songs:
        sid = s.get("id")
        label = sid or s.get("title") or "(無名の曲)"
        if not sid:
            errors.append("id のない曲があります")
        elif sid in ids:
            errors.append(f"曲IDが重複しています: {sid}")
        ids.add(sid)
        if not s.get("title"):
            errors.append(f"{label}: title が空です")
        if not s.get("artist"):
            errors.append(f"{label}: artist が空です")
        yid = s.get("youtube_id") or ""
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", yid):
            errors.append(f"{label}: youtube_id の形式が正しくありません: {yid}")
        qs, qe, he = s.get("quiz_start"), s.get("quiz_end"), s.get("hint_end")
        ans_s, ans_e = s.get("answer_start"), s.get("answer_end")
        for name, v in (("quiz_start", qs), ("quiz_end", qe), ("hint_end", he),
                        ("answer_start", ans_s), ("answer_end", ans_e)):
            if not isinstance(v, (int, float)) or v < 0:
                errors.append(f"{label}: {name} が不正です: {v}")
        if all(isinstance(v, (int, float)) for v in (qs, qe, he)):
            if not qs < qe:
                errors.append(f"{label}: quiz_start < quiz_end になっていません")
            if qe > he:
                errors.append(f"{label}: quiz_end が hint_end を超えています")
        if all(isinstance(v, (int, float)) for v in (ans_s, ans_e)) and not ans_s < ans_e:
            errors.append(f"{label}: answer_start < answer_end になっていません")

    for e in errors:
        print(f"[NG] {e}")
    if errors:
        print(f"\nチェック失敗: {len(errors)} 件の問題があります（曲数 {len(songs)}）")
        return 1
    print(f"チェックOK: 曲 {len(songs)} 件")
    return 0


if __name__ == "__main__":
    sys.exit(main())
