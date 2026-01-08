import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, 
  FileText, 
  Upload, 
  Zap, 
  Shield, 
  Clock,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Brain,
  Target,
  GraduationCap
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Generation',
      description: 'Our advanced AI creates authentic exam-style questions based on real GCE O-Level patterns.',
      color: 'from-indigo-500 to-purple-600',
    },
    {
      icon: Target,
      title: 'Difficulty Levels',
      description: 'Choose from foundational, standard, or advanced difficulty to match your skill level.',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: FileText,
      title: 'Multiple Formats',
      description: 'Generate Paper 1, Paper 2, or Oral examination papers with specific sections.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Get your personalized practice paper in seconds, ready to download as PDF.',
      color: 'from-pink-500 to-rose-600',
    },
    {
      icon: Upload,
      title: 'OCR Processing',
      description: 'Upload existing papers for text extraction and analysis with our OCR engine.',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is protected with industry-standard encryption and authentication.',
      color: 'from-violet-500 to-purple-600',
    },
  ];

  const benefits = [
    'Unlimited practice paper generation',
    'Customizable topics and themes',
    'Aligned with GCE O-Level syllabus',
    'Instant PDF downloads',
    'Progress tracking dashboard',
    'Regular content updates',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.1),transparent_50%)]" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-8 animate-in fade-in slide-down">
                <Sparkles className="h-4 w-4" />
                AI-Powered Exam Preparation
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                Master GCE O-Level English with{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  AI-Generated Papers
                </span>
          </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
                Generate personalized practice papers tailored to your learning needs. 
                Choose your difficulty, topics, and format — get exam-ready in minutes.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="text-base px-8">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="text-base px-8">
                    Sign In
                  </Button>
                </Link>
              </div>

              {/* Social Proof */}
              <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  Free papers included
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  Cancel anytime
                </div>
              </div>
            </div>

            {/* Hero Image/Preview */}
            <div className="mt-16 relative max-w-5xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-950 to-transparent z-10 h-32 bottom-0 top-auto" />
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl shadow-indigo-500/10 border border-slate-200 dark:border-slate-800 overflow-hidden">
                {/* Mock Browser Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 rounded-lg bg-white dark:bg-slate-700 text-xs text-slate-500 dark:text-slate-400">
                      gce-english.app/generate
                    </div>
                  </div>
                </div>
                {/* Mock Content */}
                <div className="p-8 grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
                    <div className="space-y-2">
                      <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg" />
                      <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg" />
                      <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg" />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <div className="h-8 w-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full" />
                      <div className="h-8 w-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full" />
                      <div className="h-8 w-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full" />
                    </div>
                    <div className="h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl mt-4" />
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 space-y-3">
                    <div className="h-4 bg-indigo-200 dark:bg-indigo-900/50 rounded w-1/2" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-4/6" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-gray-50/50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Everything you need to excel
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Our platform provides all the tools you need to prepare for your GCE O-Level English examination.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-lg hover:border-indigo-500/20 dark:hover:border-indigo-400/20 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {feature.description}
          </p>
        </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-6">
                  <GraduationCap className="h-4 w-4" />
                  Why Choose Us
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  Supercharge your exam preparation
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                  Join thousands of students who have improved their English grades with our AI-powered practice papers. 
                  Our system learns from real exam patterns to create authentic questions.
                </p>
                <ul className="space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link href="/signup">
                    <Button size="lg">
                      Get Started Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
                <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                      <BookOpen className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">Paper Generated</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Just now</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Format</span>
                      <span className="font-medium text-slate-900 dark:text-white">Paper 1 - Section A</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Difficulty</span>
                      <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium">Standard</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Topics</span>
                      <div className="flex gap-1">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-400">Technology</span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-400">Environment</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <div className="h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-sm font-medium">
                      Download PDF
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-30" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to ace your English exam?
              </h2>
              <p className="text-lg text-indigo-100 mb-10">
                Join now and get instant access to AI-generated practice papers. 
                Start your journey to exam success today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button 
                    size="lg" 
                    className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-indigo-900/30 text-base px-8"
                  >
                    Create Free Account
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-white/30 text-white hover:bg-white/10 text-base px-8"
                  >
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
        </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
