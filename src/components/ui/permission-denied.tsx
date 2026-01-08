'use client';

import { ShieldX } from 'lucide-react';
import { Card, CardContent } from './card';
import { Button } from './button';
import Link from 'next/link';

export function PermissionDenied() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Card className="max-w-lg mx-auto">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-6">
            <ShieldX className="h-8 w-8 text-red-600 dark:text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Access Denied
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-2">
            You do not have permission to access this section.
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500 mb-6">
            Only the administrator account (<span className="font-mono text-indigo-600 dark:text-indigo-400">admin@admin.com</span>) can manage uploads, database sync, and other admin tools. All other users can generate and download papers only.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/dashboard">
              <Button variant="secondary">
                Go to Dashboard
              </Button>
            </Link>
            <Link href="/generate">
              <Button>
                Generate Paper
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

