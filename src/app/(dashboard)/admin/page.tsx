'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { useToastContext } from '@/contexts/toast-context';
import { startSync, getSyncStatus } from '@/lib/api/sync';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { PermissionDenied } from '@/components/ui/permission-denied';
import type { SyncStatus, SyncResponse } from '@/types';
import { formatDuration, capitalizeFirst } from '@/lib/utils';
import { 
  RefreshCw, 
  Database, 
  FileText, 
  CheckCircle,
  XCircle,
  AlertCircle,
  PlayCircle,
  Layers
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminPage() {
  const { isAdmin, isLoading: authLoading } = useAuth();
  const [status, setStatus] = useState<SyncStatus | null>(null);
  const [syncResult, setSyncResult] = useState<SyncResponse | null>(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [forceReprocess, setForceReprocess] = useState(false);
  const [fileFilter, setFileFilter] = useState('');

  const { error: showError, success, info } = useToastContext();

  // Show permission denied for non-admin users
  if (!authLoading && !isAdmin) {
    return <PermissionDenied />;
  }

  const fetchStatus = async () => {
    try {
      const data = await getSyncStatus();
      setStatus(data);
    } catch (err) {
      showError('Failed to load status', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setIsLoadingStatus(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncResult(null);
    info('Sync started', 'This may take several minutes...');

    try {
      const result = await startSync({
        force_reprocess: forceReprocess,
        file_filter: fileFilter || undefined,
      });
      setSyncResult(result);
      success('Sync complete!', `Processed ${result.processed_files} files.`);
      // Refresh status
      fetchStatus();
    } catch (err) {
      showError('Sync failed', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setIsSyncing(false);
    }
  };

  const getStatusIcon = (fileStatus: string) => {
    switch (fileStatus) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      case 'skipped':
        return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (fileStatus: string) => {
    switch (fileStatus) {
      case 'success':
        return <Badge variant="success">Success</Badge>;
      case 'skipped':
        return <Badge variant="warning">Skipped</Badge>;
      case 'failed':
        return <Badge variant="error">Failed</Badge>;
      default:
        return <Badge variant="default">{fileStatus}</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Manage document sync, embeddings, and system status.
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {isLoadingStatus ? (
            <>
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-5 flex items-center justify-center h-24">
                    <Spinner size="sm" />
                  </CardContent>
                </Card>
              ))}
            </>
          ) : status ? (
            <>
              <Card variant="gradient">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                      <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Original Papers
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">
                    {status.original_papers_count}
                  </div>
                </CardContent>
              </Card>
              
              <Card variant="gradient">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                      <Database className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Extracted Texts
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">
                    {status.extracted_texts_count}
                  </div>
                </CardContent>
              </Card>
              
              <Card variant="gradient">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <Layers className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Total Chunks
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">
                    {status.embedding_stats.total_chunks}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="col-span-3">
              <CardContent className="p-5 text-center text-slate-500 dark:text-slate-400">
                Failed to load status. Click refresh to try again.
              </CardContent>
            </Card>
          )}
        </div>

        {/* Embedding Breakdown */}
        {status && status.embedding_stats.breakdown.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Embedding Breakdown</CardTitle>
              <CardDescription>Chunks by paper type and section</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                        Paper Type
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                        Section
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                        Chunks
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {status.embedding_stats.breakdown.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-slate-100 dark:border-slate-800 last:border-0"
                      >
                        <td className="py-3 px-4 text-sm text-slate-900 dark:text-white">
                          {item.paper_type ? capitalizeFirst(item.paper_type.replace('_', ' ')) : '—'}
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                          {item.section ? capitalizeFirst(item.section.replace('_', ' ')) : '—'}
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-900 dark:text-white text-right font-medium">
                          {item.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sync Control */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5" />
              Run Sync
            </CardTitle>
            <CardDescription>
              Process papers: OCR, extract metadata, generate embeddings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="File Filter (Optional)"
                placeholder="e.g., *Paper-1*"
                value={fileFilter}
                onChange={(e) => setFileFilter(e.target.value)}
                hint="Glob pattern to filter files"
              />
              <div className="flex items-end">
                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors w-full">
                  <input
                    type="checkbox"
                    checked={forceReprocess}
                    onChange={(e) => setForceReprocess(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <div>
                    <span className="font-medium text-slate-900 dark:text-white">
                      Force Reprocess
                    </span>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Reprocess already processed files
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex gap-3">
            <Button
              onClick={handleSync}
              isLoading={isSyncing}
              disabled={isSyncing}
              size="lg"
            >
              {isSyncing ? 'Syncing...' : 'Start Sync'}
              <RefreshCw className={cn('ml-2 h-4 w-4', isSyncing && 'animate-spin')} />
            </Button>
            <Button
              variant="outline"
              onClick={fetchStatus}
              disabled={isLoadingStatus}
            >
              Refresh Status
            </Button>
          </CardFooter>
        </Card>

        {/* Sync Results */}
        {syncResult && (
          <Card className="animate-in slide-up">
            <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-t-2xl">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Sync Results
              </CardTitle>
              <CardDescription className="text-emerald-100">
                Completed in {formatDuration(syncResult.duration_seconds)}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5">
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {syncResult.total_files}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Total Files</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {syncResult.processed_files}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Processed</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20">
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                    {syncResult.skipped_files}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Skipped</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {syncResult.failed_files}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Failed</div>
                </div>
              </div>

              {/* File Results */}
              {syncResult.file_results.length > 0 && (
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white mb-3">
                    File Details
                  </h4>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {syncResult.file_results.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {getStatusIcon(file.status)}
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                              {file.filename}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {file.paper_type} • {file.year} • {file.chunks_created} chunks
                            </p>
                          </div>
                        </div>
                        {getStatusBadge(file.status)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

