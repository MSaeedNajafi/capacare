const fs = require('fs');
const chalk = require('chalk');

const commitMessageFileLocation = process.argv[2] || '.git/COMMIT_EDITMSG';

const configuration = {
  commitMessage: fs.readFileSync(commitMessageFileLocation, { encoding: 'utf-8' }),
  errorMessage: "Whoops, your commit message doesn't match pattern. Review the accepted formats, and try again",
  mergeCommitRegex: /^Merge\s+.+/i,
  // commitMessagePatterns: [/(feat|fix|task|release)\/CAP-\d+: .+/, /release\/\d+:\s.+/],
  commitMessagePatterns: [],
};

// Do not enforce commit message standards if it's a merge commit.
if (configuration.mergeCommitRegex.test(configuration.commitMessage)) {
  process.exit(0);
}

for (const pattern of configuration.commitMessagePatterns) {
  try {
    const regex = new RegExp(pattern);

    if (regex.test(configuration.commitMessage)) {
      console.log(chalk.green('Awesome! Your commit message meets the requirements.'));
      process.exit(0);
    }
  } catch (error) {
    // Do nothing
  }
}

console.warn(chalk.red(configuration.errorMessage));
console.log(
  chalk.green(`Accepted formats
  - feat/CAP-XXX: ...
  - fix/CAP-XXX: ...
  - task/CAP-XXX: ...
  - release/ddmmyy: ...
    
XXX represents your ticket number.`),
);
process.exit(1);
