# 🎓 学習・テスト・内面支援 統合システム Ver.2

本リポジトリは、以下を一体化した **研究レベルの学級経営ダッシュボード** を Google Apps Script + Google Spreadsheet で実装するための初期構成です。

- 学習行動の可視化
- テスト対策の半自動設計
- 内面状態の継続把握
- 生成AIを活用した早期アラート
- 指導履歴の体系化
- 保護者向けPDF出力

## 構成

- `docs/system-spec-ja.md` : 仕様の整理版（画面・DB・ロジック）
- `gas/Setup.gs` : スプレッドシート初期化（シート作成・ヘッダ投入）
- `gas/Triggers.gs` : 日次・月次・テスト終了のトリガー処理
- `gas/Alerts.gs` : ルールベース＋AI拡張を想定したアラート判定
- `gas/Reports.gs` : 月次・テスト期間レポート集計とPDF保存

## 使い方（初期）

1. Apps Script プロジェクトに `gas/*.gs` を配置
2. `setupSpreadsheet()` を実行
3. `installTriggers()` を実行
4. 生徒・計画・振り返りデータをシート入力
5. 日次トリガーで `runDailyPipeline()` がアラート判定を実行
6. 月末は `runMonthlyPipeline()` が PDF レポートを生成

## 実装方針

- まずは **ルールベース判定**（閾値・連続日数）で運用
- 次段階で `runAIAssessment()` を外部LLM API/Vertex AI連携に差し替え
- PDFは Google Docs テンプレートに差し込み後、Driveへ保存

## 注意

- 本コードは研究・教育現場向けのスターターです。
- 個人情報やセンシティブ情報を扱うため、権限管理・監査ログ・匿名化運用を必ず実施してください。
