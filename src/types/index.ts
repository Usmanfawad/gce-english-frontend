// User Types
export interface User {
  id: string;
  email: string;
  full_name: string;
  created_at: string | null;
}

export interface SignupRequest {
  email: string;
  password: string;
  full_name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

// Document Types
export type Difficulty = 'foundational' | 'standard' | 'advanced';
export type PaperFormat = 'paper_1' | 'paper_2' | 'oral';

// Paper 1 & Paper 2 sections
export type PaperSection = 'section_a' | 'section_b' | 'section_c';

// Oral exam sections
export type OralSection = 'reading_aloud' | 'sbc' | 'conversation';

// Combined section type
export type Section = PaperSection | OralSection;

export type VisualMode = 'embed' | 'text_only' | 'auto';
export type SearchProvider = 'openai' | 'llm' | 'hybrid';

export interface GeneratePaperRequest {
  difficulty: Difficulty;
  paper_format: PaperFormat;
  section?: Section;
  topics?: string[];
  additional_instructions?: string;
  visual_mode?: VisualMode;
  search_provider?: SearchProvider;
  generate_answer_key?: boolean;
}

// Answer key structure
export interface AnswerKeyData {
  paper_format: string;
  section: string | null;
  answers: Record<string, unknown>;
  created_at: string;
}

export interface PaperGenerationResponse {
  difficulty: Difficulty;
  paper_format: PaperFormat;
  section?: Section;
  pdf_path: string;
  text_path: string;
  created_at: string;
  preview: string;
  visual_meta: unknown | null;
  download_url: string;
  answer_key?: AnswerKeyData | null;
  answer_key_pdf_path?: string | null;
}

export interface IngestResponse {
  original_filename: string;
  text_path: string;
  page_count: number;
  character_count: number;
  language: string;
}

// Sync Types
export interface SyncRequest {
  force_reprocess?: boolean;
  file_filter?: string;
}

export interface FileResult {
  filename: string;
  status: 'success' | 'skipped' | 'failed';
  paper_type: string;
  year: string;
  chunks_created: number;
  error_message: string | null;
}

export interface SyncResponse {
  total_files: number;
  processed_files: number;
  skipped_files: number;
  failed_files: number;
  total_chunks: number;
  total_embeddings: number;
  duration_seconds: number;
  file_results: FileResult[];
}

export interface EmbeddingBreakdown {
  paper_type: string;
  section: string;
  count: number;
}

export interface EmbeddingStats {
  total_chunks: number;
  total_files: number;
  breakdown: EmbeddingBreakdown[];
}

export interface SyncStatus {
  original_papers_count: number;
  extracted_texts_count: number;
  embedding_stats: EmbeddingStats;
}

// API Health
export interface HealthResponse {
  message: string;
  version: string;
  status: string;
  docs: string;
  redoc: string;
}

// Error Types
export interface ApiError {
  detail: string;
}

