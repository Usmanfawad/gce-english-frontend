export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';

export const AUTH_TOKEN_KEY = 'gce_access_token';

export const DIFFICULTY_OPTIONS = [
  { value: 'foundational', label: 'Foundational' },
  { value: 'standard', label: 'Standard' },
  { value: 'advanced', label: 'Advanced' },
] as const;

export const PAPER_FORMAT_OPTIONS = [
  { value: 'paper_1', label: 'Paper 1' },
  { value: 'paper_2', label: 'Paper 2' },
  { value: 'oral', label: 'Oral' },
] as const;

export const SECTION_OPTIONS = [
  { value: 'section_a', label: 'Section A' },
  { value: 'section_b', label: 'Section B' },
  { value: 'section_c', label: 'Section C' },
] as const;

export const ORAL_SECTION_OPTIONS = [
  { value: 'reading_aloud', label: 'Reading Aloud' },
  { value: 'sbc', label: 'Stimulus-Based Conversation (SBC)' },
  { value: 'conversation', label: 'Conversation' },
] as const;

export const VISUAL_MODE_OPTIONS = [
  { value: 'embed', label: 'Embed Images' },
  { value: 'text_only', label: 'Text Only' },
  { value: 'auto', label: 'Auto' },
] as const;

export const SEARCH_PROVIDER_OPTIONS = [
  { value: 'openai', label: 'OpenAI' },
  { value: 'llm', label: 'LLM' },
  { value: 'hybrid', label: 'Hybrid' },
] as const;

export const TOPIC_SUGGESTIONS = [
  'technology',
  'environment',
  'education',
  'health',
  'society',
  'culture',
  'economics',
  'politics',
  'science',
  'sports',
] as const;

