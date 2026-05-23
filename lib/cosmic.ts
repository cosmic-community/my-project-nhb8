import { createBucketClient } from '@cosmicjs/sdk'
import { EnhancementPreset, PhotoSubmission } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getEnhancementPresets(): Promise<EnhancementPreset[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'enhancement-presets' })
      .props(['id', 'slug', 'title', 'metadata', 'type'])
      .depth(1);
    return response.objects as EnhancementPreset[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch enhancement presets');
  }
}

export async function getEnhancementPreset(slug: string): Promise<EnhancementPreset | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'enhancement-presets', slug })
      .depth(1);
    return response.object as EnhancementPreset;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch enhancement preset');
  }
}

export async function getPhotoSubmissions(): Promise<PhotoSubmission[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'photo-submissions' })
      .props(['id', 'slug', 'title', 'metadata', 'type', 'created_at'])
      .depth(1);
    return (response.objects as PhotoSubmission[]).sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch photo submissions');
  }
}

export async function getPhotoSubmission(slug: string): Promise<PhotoSubmission | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'photo-submissions', slug })
      .depth(1);
    return response.object as PhotoSubmission;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch photo submission');
  }
}