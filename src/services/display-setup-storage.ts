import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

import type { Branch, Organization } from '@/services/api-types';

const FILE_NAME = 'token-display-setup.json';
const WEB_KEY = 'token-display-setup';

export type SavedDisplaySetup = {
  branchCode: string;
  organization: Organization;
  branches: Branch[];
  selectedBranch: Branch;
};

function isBranch(value: unknown): value is Branch {
  if (!value || typeof value !== 'object') return false;
  const branch = value as Branch;
  return typeof branch.id === 'string' && branch.id.length > 0 && typeof branch.name === 'string';
}

function isOrganization(value: unknown): value is Organization {
  if (!value || typeof value !== 'object') return false;
  const org = value as Organization;
  return typeof org.id === 'string' && org.id.length > 0 && typeof org.name === 'string';
}

function isSavedSetup(value: unknown): value is SavedDisplaySetup {
  if (!value || typeof value !== 'object') return false;
  const setup = value as SavedDisplaySetup;
  return (
    typeof setup.branchCode === 'string' &&
    setup.branchCode.trim().length > 0 &&
    isOrganization(setup.organization) &&
    isBranch(setup.selectedBranch) &&
    Array.isArray(setup.branches) &&
    setup.branches.every(isBranch)
  );
}

function setupFile(): File {
  return new File(Paths.document, FILE_NAME);
}

async function readRaw(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return globalThis.localStorage?.getItem(WEB_KEY) ?? null;
  }
  const file = setupFile();
  if (!file.exists) return null;
  return file.text();
}

function writeRaw(value: string): void {
  if (Platform.OS === 'web') {
    globalThis.localStorage?.setItem(WEB_KEY, value);
    return;
  }
  const file = setupFile();
  if (!file.exists) {
    file.create();
  }
  file.write(value);
}

export async function loadDisplaySetup(): Promise<SavedDisplaySetup | null> {
  try {
    const raw = await readRaw();
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isSavedSetup(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function saveDisplaySetup(setup: SavedDisplaySetup): Promise<void> {
  try {
    writeRaw(JSON.stringify(setup));
  } catch {
    // Display can still open this session if storage is unavailable.
  }
}
