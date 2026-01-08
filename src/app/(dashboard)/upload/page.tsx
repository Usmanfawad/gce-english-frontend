'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { useToastContext } from '@/contexts/toast-context';
import { ingestDocument } from '@/lib/api/documents';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { PermissionDenied } from '@/components/ui/permission-denied';
import type { IngestResponse } from '@/types';
import { 
  Upload as UploadIcon, 
  FileText, 
  X, 
  CheckCircle,
  File
} from 'lucide-react';
import { cn } from '@/lib/utils';

const LANGUAGE_OPTIONS = [
  { value: 'eng', label: 'English' },
  { value: 'chi_sim', label: 'Chinese (Simplified)' },
  { value: 'chi_tra', label: 'Chinese (Traditional)' },
  { value: 'mal', label: 'Malay' },
  { value: 'tam', label: 'Tamil' },
];

export default function UploadPage() {
  const { isAdmin, isLoading: authLoading } = useAuth();

  // Show permission denied for non-admin users
  if (!authLoading && !isAdmin) {
    return <PermissionDenied />;
  }
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState('eng');
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState<IngestResponse | null>(null);

  const { error: showError, success } = useToastContext();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      setResult(null);
    } else {
      showError('Invalid file', 'Please upload a PDF file.');
    }
  }, [showError]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setResult(null);
    } else if (selectedFile) {
      showError('Invalid file', 'Please upload a PDF file.');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsLoading(true);
    try {
      const response = await ingestDocument(file, language);
      setResult(response);
      success('Upload successful!', 'Your document has been processed.');
    } catch (err) {
      showError('Upload failed', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setResult(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Upload Document
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Upload a PDF to extract text using OCR processing.
          </p>
        </div>

        {/* Upload Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Upload PDF</CardTitle>
            <CardDescription>
              Drag and drop or click to select a PDF file
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Dropzone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200',
                isDragging
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500',
                file && 'border-solid border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
              )}
            >
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isLoading}
              />
              
              {file ? (
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <File className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-slate-900 dark:text-white truncate max-w-xs">
                      {file.name}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile();
                    }}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    disabled={isLoading}
                  >
                    <X className="h-5 w-5 text-slate-400" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                    <UploadIcon className="h-8 w-8 text-slate-400" />
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      Click to upload
                    </span>{' '}
                    or drag and drop
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-500">
                    PDF files only
                  </p>
                </>
              )}
            </div>

            {/* Language Selector */}
            <Select
              label="OCR Language"
              options={LANGUAGE_OPTIONS}
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              hint="Select the primary language of the document"
            />
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleUpload}
              disabled={!file}
              isLoading={isLoading}
              className="w-full"
              size="lg"
            >
              {isLoading ? 'Processing...' : 'Upload & Process'}
              <UploadIcon className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>

        {/* Result Card */}
        {result && (
          <Card variant="gradient" className="animate-in slide-up">
            <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Processing Complete
              </CardTitle>
              <CardDescription className="text-emerald-100">
                Your document has been successfully processed
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Original File
                  </p>
                  <p className="font-medium text-slate-900 dark:text-white truncate">
                    {result.original_filename}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Language
                  </p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {LANGUAGE_OPTIONS.find((l) => l.value === result.language)?.label || result.language}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Page Count
                  </p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {result.page_count} pages
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Character Count
                  </p>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {result.character_count.toLocaleString()} chars
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  Output Path
                </p>
                <code className="block p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300 font-mono break-all">
                  {result.text_path}
                </code>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setFile(null);
                  setResult(null);
                }}
              >
                Upload Another Document
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}

