#!/usr/bin/env npx tsx
/**
 * GenAI CLI — base setup for failure analysis, locator suggestions, and test generation.
 *
 * Usage:
 *   npm run genai -- analyze-failure --file test-results/genai/<id>.json
 *   npm run genai -- suggest-locators --dom path/to/dom.html --element "Submit button"
 *   npm run genai -- generate-test --feature login --scenario valid-credentials
 *   npm run genai -- status
 */

import * as fs from 'fs';
import * as path from 'path';
import { loadGenAIConfig, isGenAIEnabled, isFeatureEnabled } from '../config';
import { getGenAIProvider } from '../providerFactory';
import type { FailureContext } from '../types';

function printUsage(): void {
  console.log(`
GenAI CLI — Playwright Framework

Commands:
  status                              Show GenAI config and feature flags
  analyze-failure --file <path>       Analyze an exported failure context JSON
  suggest-locators --dom <path>       Suggest locators from a DOM snapshot
                    --element <desc>
  generate-test --feature <name>      Generate a test spec skeleton
                --scenario <name>
                [--out <dir>]

Environment:
  GENAI_ENABLED=true                  Enable GenAI features
  GENAI_PROVIDER=stub|openai|anthropic
  GENAI_API_KEY=...                   Provider API key
`);
}

function parseArgs(argv: string[]): { command: string; flags: Record<string, string> } {
  const args = argv.slice(2);
  const command = args[0] ?? 'help';
  const flags: Record<string, string> = {};

  for (let i = 1; i < args.length; i++) {
    if (args[i].startsWith('--') && i + 1 < args.length) {
      flags[args[i].slice(2)] = args[i + 1];
      i++;
    }
  }

  return { command, flags };
}

async function cmdStatus(): Promise<void> {
  const config = loadGenAIConfig();
  console.log('GenAI Status');
  console.log('────────────');
  console.log(`Enabled:              ${isGenAIEnabled()}`);
  console.log(`Provider:             ${config.provider}`);
  console.log(`Output dir:           ${config.outputDir}`);
  console.log(`Export failures:      ${config.exportFailureContext}`);
  console.log(`Capture DOM:          ${config.captureDomSnapshot}`);
  console.log('Features:');
  for (const [key, value] of Object.entries(config.features)) {
    console.log(`  ${key}: ${value}`);
  }
}

async function cmdAnalyzeFailure(flags: Record<string, string>): Promise<void> {
  const file = flags.file;
  if (!file || !fs.existsSync(file)) {
    console.error('Provide --file pointing to an exported failure JSON.');
    process.exit(1);
  }

  const context = JSON.parse(fs.readFileSync(path.resolve(file), 'utf-8')) as FailureContext;
  const provider = getGenAIProvider();
  const analysis = await provider.analyzeFailure(context);
  console.log(analysis);
}

async function cmdSuggestLocators(flags: Record<string, string>): Promise<void> {
  const domPath = flags.dom;
  const element = flags.element;
  if (!domPath || !element) {
    console.error('Provide --dom and --element');
    process.exit(1);
  }

  if (!isFeatureEnabled('locatorSuggestions')) {
    console.warn('Feature disabled in config — running stub provider for preview.');
  }

  const domSnapshot = fs.readFileSync(path.resolve(domPath), 'utf-8');
  const provider = getGenAIProvider();
  const suggestions = await provider.suggestLocators({ domSnapshot, elementDescription: element });
  console.log(JSON.stringify(suggestions, null, 2));
}

async function cmdGenerateTest(flags: Record<string, string>): Promise<void> {
  const feature = flags.feature;
  const scenario = flags.scenario;
  if (!feature || !scenario) {
    console.error('Provide --feature and --scenario');
    process.exit(1);
  }

  if (!isFeatureEnabled('testGeneration')) {
    console.warn('Feature disabled in config — running stub provider for preview.');
  }

  const provider = getGenAIProvider();
  const skeleton = await provider.generateTest({ feature, scenario });
  const outDir = flags.out ? path.resolve(flags.out) : path.resolve('test-results', 'genai', 'generated');

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, skeleton.specFileName);
  fs.writeFileSync(outFile, skeleton.specContent, 'utf-8');

  console.log(`Generated: ${outFile}`);
  console.log('Suggested locators:', skeleton.suggestedLocators.join(', '));
  console.log('Suggested pages:', skeleton.suggestedPageMethods.join(', '));
}

async function main(): Promise<void> {
  const { command, flags } = parseArgs(process.argv);

  switch (command) {
    case 'status':
      await cmdStatus();
      break;
    case 'analyze-failure':
      await cmdAnalyzeFailure(flags);
      break;
    case 'suggest-locators':
      await cmdSuggestLocators(flags);
      break;
    case 'generate-test':
      await cmdGenerateTest(flags);
      break;
    case 'help':
    default:
      printUsage();
      break;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
