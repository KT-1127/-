function installTriggers() {
  const existing = ScriptApp.getProjectTriggers();
  existing.forEach((trigger) => ScriptApp.deleteTrigger(trigger));

  ScriptApp.newTrigger('runDailyPipeline')
    .timeBased()
    .everyDays(1)
    .atHour(6)
    .create();

  ScriptApp.newTrigger('runMonthlyPipeline')
    .timeBased()
    .onMonthDay(28)
    .atHour(23)
    .create();
}

function runDailyPipeline() {
  evaluateRuleBasedAlerts();
  evaluateAIAssistedAlerts();
}

function runMonthlyPipeline() {
  generateMonthlyReportsForAllStudents();
  generateFinishedTestPeriodReports();
}
