"""quiz.json の事前チェック。本番データを入れたら、ビルド前に実行してください。
使い方: python validate.py
問題があれば一覧で表示し、終了コード 1 で終わります。
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
errors = []
warnings = []


def main():
    path = ROOT / "quiz.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"[NG] quiz.json が読み込めません: {e}")
        return 1

    themes = data.get("themes")
    if not isinstance(themes, list) or not themes:
        errors.append("themes が空、または配列ではありません")
        themes = []

    theme_ids = set()
    quiz_ids = set()
    total = 0
    for t in themes:
        tid = t.get("id")
        if not tid:
            errors.append("id のないテーマがあります")
        elif tid in theme_ids:
            errors.append(f"テーマIDが重複しています: {tid}")
        theme_ids.add(tid)
        quizzes = t.get("quizzes")
        if not isinstance(quizzes, list) or not quizzes:
            errors.append(f"テーマ「{t.get('name')}」に問題がありません")
            continue
        for q in quizzes:
            total += 1
            qid = q.get("id")
            label = qid or q.get("panel_name") or "(無名の問題)"
            if not qid:
                errors.append(f"テーマ「{t.get('name')}」に id のない問題があります")
            elif qid in quiz_ids:
                errors.append(f"問題IDが重複しています: {qid}")
            quiz_ids.add(qid)
            if not q.get("question"):
                errors.append(f"{label}: question が空です")
            if not q.get("answer"):
                errors.append(f"{label}: answer が空です")
            if q.get("type") == "choice":
                choices = q.get("choices") or []
                if len(choices) < 2:
                    errors.append(f"{label}: 選択肢は2つ以上必要です")
                ai = q.get("answer_index")
                if not isinstance(ai, int) or not (0 <= ai < len(choices)):
                    errors.append(f"{label}: answer_index が選択肢の範囲外です")
                elif q.get("answer") and choices[ai] != q["answer"]:
                    warnings.append(f"{label}: answer_index の選択肢と answer の文が一致しません")
            media = q.get("media")
            if media:
                for key in ("question_image", "answer_image"):
                    rel = media.get(key)
                    if rel and not (ROOT / rel).exists():
                        errors.append(f"{label}: {key} のファイルがありません: {rel}")

    for w in warnings:
        print(f"[注意] {w}")
    for e in errors:
        print(f"[NG] {e}")
    if errors:
        print(f"\nチェック失敗: {len(errors)} 件の問題があります（問題数 {total}）")
        return 1
    print(f"チェックOK: テーマ {len(themes)} 件 / 問題 {total} 件")
    return 0


if __name__ == "__main__":
    sys.exit(main())
