'use client';

import { useState } from 'react';
import { useToastContext } from '@/contexts/toast-context';
import { generatePaper } from '@/lib/api/documents';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DIFFICULTY_OPTIONS,
  PAPER_FORMAT_OPTIONS,
  SECTION_OPTIONS,
  ORAL_SECTION_OPTIONS,
  TOPIC_SUGGESTIONS
} from '@/config/constants';
import type { Difficulty, PaperFormat, Section, PaperGenerationResponse } from '@/types';
import {
  Sparkles,
  Download,
  FileText,
  X,
  Plus,
  Eye,
  Key
} from 'lucide-react';
import { formatDate, capitalizeFirst, getDifficultyColor, getPaperFormatLabel, getSectionLabel } from '@/lib/utils';

export default function GeneratePage() {
  const [difficulty, setDifficulty] = useState<Difficulty>('standard');
  const [paperFormat, setPaperFormat] = useState<PaperFormat>('paper_1');
  const [section, setSection] = useState<Section | ''>('');
  const [topics, setTopics] = useState<string[]>([]);
  const [customTopic, setCustomTopic] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');
  const [generateAnswerKey, setGenerateAnswerKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PaperGenerationResponse | null>(null);

  const { error: showError, success } = useToastContext();

  const showPaperSectionSelector = paperFormat === 'paper_1' || paperFormat === 'paper_2';
  const showOralSectionSelector = paperFormat === 'oral';

  const handleAddTopic = (topic: string) => {
    const trimmedTopic = topic.trim().toLowerCase();
    if (trimmedTopic && !topics.includes(trimmedTopic)) {
      setTopics([...topics, trimmedTopic]);
    }
  };

  const handleAddCustomTopic = () => {
    if (customTopic.trim()) {
      handleAddTopic(customTopic);
      setCustomTopic('');
    }
  };

  const handleCustomTopicKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddCustomTopic();
    }
  };

  const handleRemoveTopic = (topic: string) => {
    setTopics(topics.filter((t) => t !== topic));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setResult(null);
    
    try {
      const response = await generatePaper({
        difficulty,
        paper_format: paperFormat,
        section: section || undefined,
        topics: topics.length > 0 ? topics : undefined,
        additional_instructions: additionalInstructions || undefined,
        visual_mode: 'embed',
        search_provider: 'openai',
        generate_answer_key: generateAnswerKey,
      });
      
      setResult(response);
      success('Paper generated!', 'Your exam paper is ready for download.');
    } catch (err) {
      showError('Generation failed', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Generate Exam Paper
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Create a personalized GCE O-Level English practice paper with AI.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Form Section */}
          <div className="lg:col-span-3 space-y-6">
            {/* Basic Options */}
            <Card>
              <CardHeader>
                <CardTitle>Paper Configuration</CardTitle>
                <CardDescription>Choose your paper format and difficulty level</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <Select
                  label="Paper Format"
                  options={[...PAPER_FORMAT_OPTIONS]}
                  value={paperFormat}
                  onChange={(e) => {
                    setPaperFormat(e.target.value as PaperFormat);
                    setSection('');
                  }}
                />
                
                {showPaperSectionSelector && (
                  <Select
                    label="Section (Optional)"
                    options={[{ value: '', label: 'Full Paper' }, ...SECTION_OPTIONS]}
                    value={section}
                    onChange={(e) => setSection(e.target.value as Section | '')}
                    hint="Leave empty to generate the full paper"
                  />
                )}

                {showOralSectionSelector && (
                  <Select
                    label="Oral Component (Optional)"
                    options={[{ value: '', label: 'Full Oral Exam' }, ...ORAL_SECTION_OPTIONS]}
                    value={section}
                    onChange={(e) => setSection(e.target.value as Section | '')}
                    hint="Leave empty to generate all oral components"
                  />
                )}
                
                <Select
                  label="Difficulty Level"
                  options={[...DIFFICULTY_OPTIONS]}
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                />

                {/* Answer Key Option */}
                <div className="flex items-center gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="generateAnswerKey"
                    checked={generateAnswerKey}
                    onChange={(e) => setGenerateAnswerKey(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="generateAnswerKey" className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                    <Key className="h-4 w-4 text-indigo-500" />
                    Generate Answer Key
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Topics */}
            <Card>
              <CardHeader>
                <CardTitle>Topics</CardTitle>
                <CardDescription>Select or enter topics to focus on (optional)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Selected Topics */}
                {topics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <Badge key={topic} variant="info" className="pl-3 pr-1 py-1.5 flex items-center gap-1">
                        {capitalizeFirst(topic)}
                        <button
                          onClick={() => handleRemoveTopic(topic)}
                          className="p-0.5 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Custom Topic Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter a custom topic..."
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    onKeyDown={handleCustomTopicKeyDown}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleAddCustomTopic}
                    disabled={!customTopic.trim()}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {/* Topic Suggestions */}
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Suggested topics:</p>
                  <div className="flex flex-wrap gap-2">
                    {TOPIC_SUGGESTIONS.filter((t) => !topics.includes(t)).map((topic) => (
                      <button
                        key={topic}
                        onClick={() => handleAddTopic(topic)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                        {capitalizeFirst(topic)}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Instructions</CardTitle>
                <CardDescription>Provide any specific requirements (optional)</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="E.g., Focus on formal register, include comprehension questions about climate change..."
                  value={additionalInstructions}
                  onChange={(e) => setAdditionalInstructions(e.target.value)}
                  rows={3}
                />
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              isLoading={isLoading}
              size="lg"
              className="w-full"
            >
              {isLoading ? 'Generating Paper...' : 'Generate Paper'}
              <Sparkles className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              {result ? (
                <Card variant="gradient" className="overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Paper Generated!
                    </CardTitle>
                    <CardDescription className="text-indigo-100">
                      {formatDate(result.created_at)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-5 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge className={getDifficultyColor(result.difficulty)}>
                        {capitalizeFirst(result.difficulty)}
                      </Badge>
                      <Badge variant="default">
                        {getPaperFormatLabel(result.paper_format)}
                      </Badge>
                      {result.section && (
                        <Badge variant="default">
                          {getSectionLabel(result.section)}
                        </Badge>
                      )}
                      {result.answer_key && (
                        <Badge variant="success" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          <Key className="h-3 w-3 mr-1" />
                          Answer Key
                        </Badge>
                      )}
                    </div>

                    {/* Preview */}
                    {result.preview && (
                      <div>
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          Preview
                        </h4>
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 text-sm text-slate-600 dark:text-slate-400 max-h-48 overflow-y-auto font-mono text-xs leading-relaxed">
                          {result.preview}
                        </div>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2">
                    <a
                      href={result.download_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <Button className="w-full" size="lg">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </Button>
                    </a>
                    {result.answer_key_pdf_path && (
                      <a
                        href={result.answer_key_pdf_path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                      >
                        <Button className="w-full" variant="secondary">
                          <Key className="mr-2 h-4 w-4" />
                          Download Answer Key
                        </Button>
                      </a>
                    )}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setResult(null)}
                    >
                      Generate Another
                    </Button>
                  </CardFooter>
                </Card>
              ) : (
                <Card className="border-2 border-dashed border-slate-200 dark:border-slate-800">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                      <FileText className="h-8 w-8 text-slate-400" />
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                      No Paper Generated Yet
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Configure your options and click &quot;Generate Paper&quot; to create a new practice paper.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
