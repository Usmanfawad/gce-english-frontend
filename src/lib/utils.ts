import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds.toFixed(0)}s`;
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');
}

export function getPaperFormatLabel(format: string): string {
  const labels: Record<string, string> = {
    paper_1: 'Paper 1',
    paper_2: 'Paper 2',
    oral: 'Oral',
  };
  return labels[format] || format;
}

export function getSectionLabel(section: string): string {
  const labels: Record<string, string> = {
    section_a: 'Section A',
    section_b: 'Section B',
    section_c: 'Section C',
    reading_aloud: 'Reading Aloud',
    sbc: 'SBC',
    conversation: 'Conversation',
  };
  return labels[section] || section;
}

export function getDifficultyColor(difficulty: string): string {
  const colors: Record<string, string> = {
    foundational: 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30',
    standard: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30',
    advanced: 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30',
  };
  return colors[difficulty] || 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800';
}

