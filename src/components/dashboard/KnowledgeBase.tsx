import React, { useState } from 'react';
import { FileText, Plus, Sparkles, Tag, BookOpen, AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export interface DocumentItem {
  id: string;
  title: string;
  tags: string[];
  content: string;
  aiSummary: string;
  date: string;
}

interface KnowledgeBaseProps {
  documents: DocumentItem[];
  onAddDocument: (title: string, content: string, tags: string[]) => void;
  onUpdateDocumentContent: (id: string, newContent: string) => void;
}

export const KnowledgeBase: React.FC<KnowledgeBaseProps> = ({
  documents,
  onAddDocument,
  onUpdateDocumentContent,
}) => {
  const [selectedDocId, setSelectedDocId] = useState<string>(documents[0]?.id || '');
  const [newTitle, setNewTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const selectedDoc = documents.find((doc) => doc.id === selectedDocId);

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddDocument(
      newTitle,
      '# ' + newTitle + '\n\nStart writing details here...',
      ['Work']
    );
    setNewTitle('');
    setIsCreating(false);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!selectedDoc) return;
    onUpdateDocumentContent(selectedDoc.id, e.target.value);
  };

  return (
    <Card className="grow flex flex-col h-full min-h-[480px] p-0 overflow-hidden">
      <div className="flex flex-col lg:flex-row h-full min-h-[480px]">
        {/* Left Side: Document list */}
        <div className="w-full lg:w-72 border-r border-neutral-900 bg-neutral-950/20 flex flex-col shrink-0">
          <div className="p-4 border-b border-neutral-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-semibold text-neutral-200 uppercase tracking-wide">
                Knowledge Vault
              </span>
            </div>
            <button
              onClick={() => setIsCreating(!isCreating)}
              className="p-1 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* New note form */}
          {isCreating && (
            <form onSubmit={handleCreateNote} className="p-3 border-b border-neutral-900 bg-neutral-900/20 flex gap-2">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="New note title..."
                className="grow bg-neutral-950 border border-neutral-800 text-xs px-2.5 py-1.5 rounded text-neutral-200 focus:outline-none"
              />
              <Button type="submit" variant="primary" size="sm" className="h-8 py-0 px-3 cursor-pointer">
                Create
              </Button>
            </form>
          )}

          {/* List */}
          <div className="grow overflow-y-auto p-2 space-y-1 no-scrollbar max-h-[360px] lg:max-h-none select-none">
            {documents.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelectedDocId(doc.id)}
                className={`
                  w-full flex flex-col text-left p-3 rounded-lg transition-all border
                  ${selectedDocId === doc.id
                    ? 'bg-neutral-900 border-neutral-800 text-white shadow-sm'
                    : 'bg-transparent border-transparent text-neutral-400 hover:bg-neutral-950/40 hover:text-white'
                  }
                `}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <FileText className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span className="text-xs font-medium truncate grow">{doc.title}</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-1">
                  {doc.tags.map((tag) => (
                    <span key={tag} className="text-[8px] bg-neutral-950 border border-neutral-800/80 px-1 py-0.2 rounded text-neutral-500 uppercase font-semibold tracking-wider font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[9px] text-neutral-600 font-mono self-end">
                  {doc.date}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Active Document Editor */}
        <div className="grow flex flex-col bg-transparent">
          {selectedDoc ? (
            <div className="flex flex-col h-full grow p-5 gap-4">
              {/* Document Header */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                <div className="min-w-0">
                  <h1 className="text-base font-heading font-semibold text-neutral-100 truncate">
                    {selectedDoc.title}
                  </h1>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Tag className="w-3 h-3 text-neutral-500" />
                    <span className="text-[10px] text-neutral-400 font-sans">
                      Tags: {selectedDoc.tags.join(', ')}
                    </span>
                  </div>
                </div>

                <Badge variant="accent">Markdown Editor</Badge>
              </div>

              {/* AI summary block */}
              <div className="p-3.5 rounded-xl border border-sky-950/30 bg-sky-950/10 flex gap-3 select-none">
                <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div className="grow">
                  <span className="text-[10px] font-semibold text-sky-300 uppercase tracking-wide">
                    AI Auto-Summary Brief
                  </span>
                  <p className="text-[11px] leading-relaxed text-sky-400/80 mt-0.5">
                    {selectedDoc.aiSummary}
                  </p>
                </div>
              </div>

              {/* Editor Workspace */}
              <div className="grow flex flex-col relative min-h-[220px]">
                <textarea
                  value={selectedDoc.content}
                  onChange={handleTextChange}
                  className="absolute inset-0 w-full h-full bg-transparent border-none text-xs leading-relaxed text-neutral-300 font-mono placeholder-neutral-600 focus:outline-none resize-none overflow-y-auto no-scrollbar"
                  placeholder="Format with markdown here..."
                />
              </div>
            </div>
          ) : (
            <div className="grow flex flex-col items-center justify-center py-20 text-neutral-500 select-none">
              <AlertCircle className="w-10 h-10 opacity-30 text-neutral-400 mb-2" />
              <p className="text-xs font-heading">No Document Selected</p>
              <p className="text-[10px] opacity-60 mt-1">Select or create a document to begin.</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
