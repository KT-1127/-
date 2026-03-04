function evaluateRuleBasedAlerts() {
  const users = getDataRows('Users');
  const settings = getActiveAlertSettings();

  users.forEach((user) => {
    settings.forEach((setting) => {
      const result = runAlertRule(user, setting);
      if (!result.triggered) return;

      createAlert({
        userId: user.id,
        alertType: setting.alertType,
        level: result.level,
        message: result.message,
      });
    });
  });
}

function evaluateAIAssistedAlerts() {
  const users = getDataRows('Users');

  users.forEach((user) => {
    const context = buildAiAlertContext(user.id, 14);
    const aiResult = runAIAssessment(context);

    if (!aiResult || aiResult.level === 'low') return;

    createAlert({
      userId: user.id,
      alertType: 'ai_risk_assessment',
      level: aiResult.level,
      message: aiResult.message,
    });
  });
}

function runAlertRule(user, setting) {
  switch (setting.alertType) {
    case 'missing_diary_consecutive_days':
      return checkMissingDiary(user.id, Number(setting.duration || 3));
    case 'low_mood_consecutive_days':
      return checkLowMood(user.id, Number(setting.threshold || 2), Number(setting.duration || 3));
    case 'zero_study_time_days':
      return checkZeroStudyTime(user.id, Number(setting.duration || 2));
    default:
      return { triggered: false };
  }
}

function checkMissingDiary(userId, duration) {
  const diaries = getRecentRowsByUser('Diaries', userId, duration);
  const triggered = diaries.length < duration;
  return {
    triggered,
    level: triggered ? 'medium' : 'low',
    message: `振り返り未提出が${duration}日連続の可能性があります。`,
  };
}

function checkLowMood(userId, threshold, duration) {
  const diaries = getRecentRowsByUser('Diaries', userId, duration);
  if (!diaries.length) return { triggered: false };

  const avgMood = diaries.reduce((sum, row) => sum + Number(row.mood || 0), 0) / diaries.length;
  const triggered = diaries.length >= duration && avgMood < threshold;

  return {
    triggered,
    level: triggered ? 'high' : 'low',
    message: `気分平均が${threshold}未満の状態が継続しています。`,
  };
}

function checkZeroStudyTime(userId, duration) {
  const plans = getRecentRowsByUser('Plans', userId, duration);
  const total = plans.reduce((sum, row) => sum + Number(row.minutes || 0), 0);
  const triggered = plans.length >= duration && total === 0;

  return {
    triggered,
    level: triggered ? 'medium' : 'low',
    message: `学習時間0分の状態が${duration}日続いています。`,
  };
}

function buildAiAlertContext(userId, days) {
  return {
    userId,
    diaries: getRecentRowsByUser('Diaries', userId, days),
    plans: getRecentRowsByUser('Plans', userId, days),
    reflections: getRecentRowsByUser('TestReflections', userId, days),
  };
}

function runAIAssessment(context) {
  // TODO: Vertex AI / OpenAI API 連携に差し替え
  // ここではサンプルとして簡易ロジックを返す
  const avgMood = context.diaries.length
    ? context.diaries.reduce((sum, row) => sum + Number(row.mood || 0), 0) / context.diaries.length
    : 3;

  if (avgMood <= 1.8) {
    return {
      level: 'high',
      message: 'AI判定: 感情指標が低下傾向です。面談・保護者連携の検討を推奨します。',
    };
  }

  if (avgMood <= 2.5) {
    return {
      level: 'medium',
      message: 'AI判定: 学習と心理状態の変調兆候があります。観察を強化してください。',
    };
  }

  return { level: 'low', message: '安定傾向です。' };
}

function getActiveAlertSettings() {
  return getDataRows('AlertSettings').filter((row) => String(row.isActive).toLowerCase() === 'true');
}

function createAlert({ userId, alertType, level, message }) {
  appendRow('Alerts', {
    id: generateId('ALT'),
    userId,
    alertType,
    level,
    message,
    createdAt: new Date().toISOString(),
    resolved: false,
  });
}
