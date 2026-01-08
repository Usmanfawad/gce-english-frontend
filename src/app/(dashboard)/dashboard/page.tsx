'use client';

import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  FileText, 
  Upload, 
  Settings, 
  Sparkles,
  ArrowRight,
  Clock,
  TrendingUp,
  BookOpen
} from 'lucide-react';

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();

  const allQuickActions = [
    {
      title: 'Generate Paper',
      description: 'Create a new exam paper with AI',
      icon: Sparkles,
      href: '/generate',
      color: 'from-indigo-500 to-purple-600',
      shadowColor: 'shadow-indigo-500/25',
      adminOnly: false,
    },
    {
      title: 'Upload Document',
      description: 'Upload PDFs for OCR processing',
      icon: Upload,
      href: '/upload',
      color: 'from-emerald-500 to-teal-600',
      shadowColor: 'shadow-emerald-500/25',
      adminOnly: true,
    },
    {
      title: 'Admin Panel',
      description: 'Manage sync and embeddings',
      icon: Settings,
      href: '/admin',
      color: 'from-amber-500 to-orange-600',
      shadowColor: 'shadow-amber-500/25',
      adminOnly: true,
    },
  ];

  // Filter quick actions based on admin status
  const quickActions = allQuickActions.filter(action => !action.adminOnly || isAdmin);

  const stats = [
    {
      label: 'Papers Generated',
      value: '—',
      icon: FileText,
      change: 'Start generating',
    },
    {
      label: 'Documents Uploaded',
      value: '—',
      icon: Upload,
      change: 'Upload your first',
    },
    {
      label: 'Practice Sessions',
      value: '—',
      icon: Clock,
      change: 'Begin practicing',
    },
    {
      label: 'Progress Score',
      value: '—',
      icon: TrendingUp,
      change: 'Track progress',
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Welcome back, {user?.full_name?.split(' ')[0] || 'Student'}!
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Ready to practice? Generate a new paper or continue where you left off.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer border-2 hover:border-indigo-500/20 dark:hover:border-indigo-400/20">
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} ${action.shadowColor} shadow-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                  {action.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {action.description}
                </p>
                <div className="mt-4 flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium group-hover:gap-2 transition-all">
                  Get started <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} variant="gradient">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="h-5 w-5 text-slate-400 dark:text-slate-500" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
              <div className="mt-2 text-xs text-indigo-600 dark:text-indigo-400">
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Getting Started Section */}
      <Card variant="glass" className="overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          <CardContent className="p-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
              <BookOpen className="h-4 w-4" />
              Getting Started
            </div>
            <CardTitle className="text-2xl mb-3">
              Create Your First Practice Paper
            </CardTitle>
            <CardDescription className="text-base mb-6">
              Our AI-powered generator creates personalized exam papers based on your preferences. 
              Choose your difficulty level, paper format, and topics to get started.
            </CardDescription>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                  1
                </div>
                Select paper format (Paper 1, Paper 2, or Oral)
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                  2
                </div>
                Choose difficulty and optional section
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                  3
                </div>
                Add topics and generate your paper
              </div>
            </div>
            <div className="mt-6">
              <Link href="/generate">
                <Button size="lg">
                  Generate Paper
                  <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/5 dark:to-purple-500/5 p-8 flex items-center justify-center">
            <div className="relative">
              <div className="w-48 h-64 bg-white dark:bg-slate-800 rounded-lg shadow-2xl transform rotate-3 border border-slate-200 dark:border-slate-700">
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-indigo-200 dark:bg-indigo-900/50 rounded w-3/4" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-4/6" />
                  <div className="mt-4 h-2 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                </div>
              </div>
              <div className="absolute -top-2 -left-2 w-48 h-64 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700">
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-purple-200 dark:bg-purple-900/50 rounded w-2/3" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                  <div className="mt-4 h-2 bg-slate-200 dark:bg-slate-700 rounded w-4/6" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

