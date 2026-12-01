import { validateAllData } from '../src/lib/data';

const errors = validateAllData();
if (errors.length > 0) {
  console.error('Data validation failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}
console.log('Data validation passed: schema, EN/FR parity, evidence files, and integrity rules OK.');
