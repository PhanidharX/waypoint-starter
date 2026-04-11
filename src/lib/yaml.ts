import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

const DATA_DIR = path.join(process.cwd(), 'data');

export function readYaml<T>(relativePath: string): T {
  const filePath = path.join(DATA_DIR, relativePath);
  const raw = fs.readFileSync(filePath, 'utf8');
  return yaml.load(raw) as T;
}

export function readYamlOr<T>(relativePath: string, fallback: T): T {
  try {
    return readYaml<T>(relativePath);
  } catch {
    return fallback;
  }
}
