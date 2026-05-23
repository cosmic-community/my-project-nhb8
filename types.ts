export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export type IntensityLevel = 'Subtle' | 'Moderate' | 'Strong' | 'Maximum';
export type SubmissionStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed';

export interface EnhancementPreset extends CosmicObject {
  type: 'enhancement-presets';
  metadata: {
    name?: string;
    description?: string;
    instruction_prompt?: string;
    intensity_level?: { key: string; value: string } | string;
    sample_preview?: CosmicImage;
  };
}

export interface PhotoSubmission extends CosmicObject {
  type: 'photo-submissions';
  metadata: {
    title?: string;
    original_photo?: CosmicImage;
    enhanced_photo?: CosmicImage;
    status?: { key: string; value: string } | string;
    notes?: string;
    preset_used?: EnhancementPreset;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}