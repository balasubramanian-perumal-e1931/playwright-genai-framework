import * as fs from 'fs';
import * as path from 'path';

export function loadFixture<T>(name: string): T {
  const fixturePath = path.resolve(process.cwd(), 'test-data', 'fixtures', `${name}.json`);

  if (!fs.existsSync(fixturePath)) {
    throw new Error(`Fixture not found: ${fixturePath}`);
  }

  const raw = fs.readFileSync(fixturePath, 'utf-8');
  return JSON.parse(raw) as T;
}
