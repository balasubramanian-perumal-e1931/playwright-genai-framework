import Ajv from 'ajv';
import * as fs from 'fs';
import * as path from 'path';

const ajv = new Ajv({ allErrors: true });

export function validateAgainstSchema(data: unknown, schemaName: string): boolean {
  const schemaPath = path.resolve(
    process.cwd(),
    'test-data',
    'schemas',
    `${schemaName}.schema.json`,
  );

  if (!fs.existsSync(schemaPath)) {
    throw new Error(`Schema not found: ${schemaPath}`);
  }

  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (!valid) {
    throw new Error(`Schema validation failed: ${JSON.stringify(validate.errors)}`);
  }

  return true;
}
