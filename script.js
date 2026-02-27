const requirementsEl = document.getElementById("requirements");
const sampleBtn = document.getElementById("sampleBtn");
const analyzeBtn = document.getElementById("analyzeBtn");
const riskListEl = document.getElementById("riskList");
const questionTemplateEl = document.getElementById("questionTemplate");

const checks = [
  {
    key: "security",
    label: "セキュリティ/アクセス制御観点",
    keywords: ["認証", "認可", "権限", "アクセス", "個人情報", "暗号化"]
  },
  {
    key: "operations",
    label: "運用保守・監視観点",
    keywords: ["監視", "運用", "保守", "バックアップ", "障害", "復旧"]
  },
  {
    key: "sla",
    label: "性能・可用性観点",
    keywords: ["可用性", "レスポンス", "性能", "同時接続", "24時間", "SLA"]
  }
];

const vagueTerms = ["速やか", "適切", "可能な限り", "原則", "必要に応じて", "望ましい"];

sampleBtn.addEventListener("click", () => {
  requirementsEl.value = [
    "個人情報を扱うため、アクセス権限を設定すること。",
    "24時間365日の運用監視が望ましい。",
    "障害時は速やかに復旧すること。",
    "バックアップの取得方法は必要に応じて調整する。"
  ].join("\n");
});

analyzeBtn.addEventListener("click", () => {
  const text = requirementsEl.value.trim();
  if (!text) {
    riskListEl.innerHTML = "<li>要件文を入力してください。</li>";
    questionTemplateEl.value = "";
    return;
  }

  const findings = [];

  for (const check of checks) {
    const hit = check.keywords.some((word) => text.includes(word));
    if (!hit) {
      findings.push(`不足の可能性: ${check.label}`);
    }
  }

  for (const term of vagueTerms) {
    if (text.includes(term)) {
      findings.push(`曖昧表現: 「${term}」は定義の明確化が必要`);
    }
  }

  if (findings.length === 0) {
    findings.push("主要観点は確認済みです。詳細見積のため数値条件を追加してください。");
  }

  riskListEl.innerHTML = findings.map((item) => `<li>${item}</li>`).join("");

  questionTemplateEl.value = [
    "1. 運用監視の対象範囲と監視時間帯を明確化できますか？",
    "2. 個人情報の保存先と暗号化方式の指定はありますか？",
    "3. 障害時の復旧目標時間(RTO)と復旧目標地点(RPO)は？",
    "4. 可用性・性能の数値目標(例: 稼働率、応答時間)はありますか？"
  ].join("\n");
});
