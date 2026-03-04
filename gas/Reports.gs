function generateMonthlyReportsForAllStudents() {
  const users = getDataRows('Users').filter((u) => u.role === 'student');
  const period = getPreviousMonthPeriod();

  users.forEach((user) => {
    const summary = buildMonthlySummary(user.id, period.start, period.end);
    const pdfUrl = exportReportPdf('monthly', user, period, summary);

    appendRow('Reports', {
      id: generateId('REP'),
      userId: user.id,
      type: 'monthly',
      periodStart: period.start,
      periodEnd: period.end,
      aiSummary: summary.aiSummary,
      teacherComment: '',
      pdfUrl,
    });
  });
}

function generateFinishedTestPeriodReports() {
  const tests = getDataRows('Tests');
  const users = getDataRows('Users').filter((u) => u.role === 'student');
  const now = new Date();

  tests.forEach((test) => {
    const examDate = new Date(test.examDate);
    if (examDate > now) return;

    users.forEach((user) => {
      const summary = buildTestPeriodSummary(user.id, test.id);
      const pdfUrl = exportReportPdf('test_period', user, test, summary);

      appendRow('Reports', {
        id: generateId('REP'),
        userId: user.id,
        type: 'test_period',
        periodStart: test.startDate,
        periodEnd: test.examDate,
        aiSummary: summary.aiSummary,
        teacherComment: '',
        pdfUrl,
      });
    });
  });
}

function buildMonthlySummary(userId, startDate, endDate) {
  const plans = getRowsByUserAndRange('Plans', userId, startDate, endDate);
  const diaries = getRowsByUserAndRange('Diaries', userId, startDate, endDate);

  const totalMinutes = plans.reduce((sum, p) => sum + Number(p.minutes || 0), 0);
  const avgMood = diaries.length
    ? diaries.reduce((sum, d) => sum + Number(d.mood || 0), 0) / diaries.length
    : 0;

  return {
    totalMinutes,
    avgMood,
    aiSummary: `月間総学習時間は${totalMinutes}分、気分平均は${avgMood.toFixed(2)}です。継続的な学習習慣形成が見られます。`,
  };
}

function buildTestPeriodSummary(userId, testId) {
  const testPlans = getDataRows('Plans').filter((p) => p.userId === userId && p.type === 'test' && p.testId === testId);
  const reflections = getDataRows('TestReflections').filter((r) => r.userId === userId && r.testId === testId);

  const totalMinutes = testPlans.reduce((sum, p) => sum + Number(p.minutes || 0), 0);
  const avgStress = reflections.length
    ? reflections.reduce((sum, r) => sum + Number(r.stressLevel || 0), 0) / reflections.length
    : 0;

  return {
    totalMinutes,
    avgStress,
    aiSummary: `テスト期間の学習時間は${totalMinutes}分、ストレス平均は${avgStress.toFixed(2)}です。`,
  };
}

function exportReportPdf(reportType, user, periodOrTest, summary) {
  // TODO: HTMLテンプレートまたはGoogle Docsテンプレートを使用してPDF化
  // 今はURLプレースホルダを返す
  return `https://drive.google.com/report-placeholder/${reportType}/${user.id}/${Date.now()}`;
}

function getPreviousMonthPeriod() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const end = new Date(now.getFullYear(), now.getMonth(), 0);
  return {
    start: Utilities.formatDate(start, Session.getScriptTimeZone(), 'yyyy-MM-dd'),
    end: Utilities.formatDate(end, Session.getScriptTimeZone(), 'yyyy-MM-dd'),
  };
}
