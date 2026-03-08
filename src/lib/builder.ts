'use client';

const BUILDER_ID_KEY = 'buildmycar_builder_id';

function generateUUID(): string {
  return crypto.randomUUID();
}

export function getBuilderId(): string {
  if (typeof window === 'undefined') return '';

  let builderId = localStorage.getItem(BUILDER_ID_KEY);
  if (!builderId) {
    builderId = generateUUID();
    localStorage.setItem(BUILDER_ID_KEY, builderId);
  }
  return builderId;
}

export function isOwner(buildBuilderId: string): boolean {
  if (typeof window === 'undefined') return false;
  return getBuilderId() === buildBuilderId;
}
