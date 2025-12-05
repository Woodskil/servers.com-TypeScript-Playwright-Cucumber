const fs = require('fs');
const path = require('path');

const reportPath = path.join(__dirname, '../reports/cucumber-report.json');

if (fs.existsSync(reportPath)) {
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  console.log('Cucumber Report Summary:');
  console.log(`Total Features: ${report.length}`);
  
  let totalScenarios = 0;
  let passedScenarios = 0;
  let failedScenarios = 0;
  
  report.forEach(feature => {
    feature.elements?.forEach(element => {
      totalScenarios++;
      if (element.steps?.every(step => step.result?.status === 'passed')) {
        passedScenarios++;
      } else {
        failedScenarios++;
      }
    });
  });
  
  console.log(`Total Scenarios: ${totalScenarios}`);
  console.log(`Passed: ${passedScenarios}`);
  console.log(`Failed: ${failedScenarios}`);
  console.log(`\nFull report available at: ${reportPath}`);
} else {
  console.log('No report found. Run tests first with: npm run test:report');
}






