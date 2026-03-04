# 学習・テスト・内面支援 統合システム 完全仕様書 Ver.2（実装整理版）

## 0. コンセプト

### 目的

- 学習行動の可視化
- テスト対策の半自動設計
- 内面状態の継続把握
- 早期アラート検知（生成AI活用）
- 指導履歴の体系化
- 保護者連携（PDF＋サイン欄）

---

## 1. データ設計（Google Spreadsheet）

### 1-1. シート一覧

1. `Users`
2. `Plans`
3. `Diaries`
4. `Tests`
5. `TestSubjects`
6. `TestReflections`
7. `Reports`
8. `AlertSettings`
9. `Alerts`
10. `GuidanceLogs`

### 1-2. 主要項目

#### Users
- `id`, `name`, `role`, `password`, `class`, `createdAt`

#### Plans
- `id`, `userId`, `date`, `subject`, `minutes`, `type`, `testId`, `createdAt`
- `type`: `normal` / `test`

#### Diaries
- `id`, `userId`, `date`, `mood`, `learningReflection`, `effortScore`, `satisfactionScore`, `teacherComment`, `createdAt`

#### Tests
- `id`, `name`, `startDate`, `examDate`

#### TestSubjects
- `id`, `testId`, `subject`, `rangeText`, `adviceText`, `recommendedWeight`

#### TestReflections
- `id`, `userId`, `testId`, `date`, `reflectionText`, `stressLevel`, `confidenceLevel`

#### Reports
- `id`, `userId`, `type`, `periodStart`, `periodEnd`, `aiSummary`, `teacherComment`, `pdfUrl`
- `type`: `monthly` / `test_period`

#### AlertSettings
- `id`, `alertType`, `threshold`, `duration`, `isActive`

#### Alerts
- `id`, `userId`, `alertType`, `level`, `message`, `createdAt`, `resolved`

#### GuidanceLogs
- `id`, `userId`, `date`, `category`, `title`, `detail`, `createdAt`

---

## 2. 生徒画面

### ダッシュボード
- 今日の学習計画
- 円形進捗バー
- 直近7日の学習・気分サマリ
- AI応援メッセージ

### 毎日の振り返り
- 今日の学習内容
- できたこと
- 改善点
- 気分（5段階）
- 努力度（1〜5）
- 満足度（1〜5）

### 月次AIレポート
- 月間総学習時間
- 教科別割合
- 気分平均
- 努力度推移
- 文章振り返り分析
- PDF出力（保護者サイン欄あり）

### テスト期間レポート
- `Plans(type=test)` と `TestReflections` を集計
- 総学習時間、教科別時間、ストレス推移、自己評価推移
- AIアドバイス
- PDF出力

---

## 3. 教師画面

### 生成AIアラート

#### ルールベース
- 未提出連続○日
- 気分平均○未満が○日
- 努力度低下が○日
- 学習時間急減（前週比）

#### AI高度判定
入力:
- 過去14日データ
- 振り返り文章
- 気分
- 学習時間

出力:
- 危険度（低・中・高）
- 要約
- 介入提案

### 生徒個別ビュー
- 最近7日の学習時間
- 気分推移
- アラート履歴
- 指導履歴
- テスト期間状況

### 指導記録
- 日付
- カテゴリ（生活/友人関係/いじめ/進路/保護者連絡）
- タイトル
- 詳細

### クラス可視化
- 提出率ヒートマップ
- 気分平均推移
- テスト前後比較
- 指導件数推移

---

## 4. バッチ/自動化（GAS）

- 毎日トリガー:
  - アラート判定
- 月末トリガー:
  - 月次AIレポート生成
  - PDF生成・Drive保存・Reports登録
- テスト終了判定:
  - テスト期間レポート生成

---

## 5. 研究活用

- 自己調整学習モデルの探索
- 感情×学習行動相関分析
- テスト期間ストレス変化
- 介入タイミング最適化

