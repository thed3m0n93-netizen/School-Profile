import React, { useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
} from 'lucide-react';
import { stripHtmlToText } from '../../utils/contentHelpers';

interface RichTextEditorProps {
  label: string;
  value: string;
  onChange: (html: string) => void;
  minHeightClass?: string;
}

export function RichTextEditor({
  label,
  value,
  onChange,
  minHeightClass = 'min-h-[220px]',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [sourceMode, setSourceMode] = useState(false);
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('https://');
  const [imagePopoverOpen, setImagePopoverOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    const el = editorRef.current;
    if (!el || sourceMode) return;
    if (el.innerHTML !== value) {
      el.innerHTML = value || '<p></p>';
    }
  }, [value, sourceMode]);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInsertLink = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = linkUrl.trim();
    if (trimmed) {
      exec('createLink', trimmed);
    }
    setLinkPopoverOpen(false);
    setLinkUrl('https://');
  };

  const handleInsertImage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = imageUrl.trim();
    if (trimmed) {
      exec('insertImage', trimmed);
    }
    setImagePopoverOpen(false);
    setImageUrl('');
  };

  const plainText = stripHtmlToText(value);
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700">{label}</span>
        <span className="text-xs text-slate-500 tabular-nums">
          {wordCount} kata · {plainText.length} karakter
        </span>
      </div>

      <div className="border border-slate-300 rounded-xl overflow-hidden bg-white">
        {/* Toolbar */}
        <div
          role="toolbar"
          aria-label={`Toolbar editor ${label}`}
          className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border-b border-slate-200"
        >
          <button
            type="button"
            title="Paragraf Normal"
            aria-label="Paragraf Normal"
            onClick={() => exec('formatBlock', 'P')}
            disabled={sourceMode}
            className="px-2 py-1.5 text-xs font-medium rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            P
          </button>
          <button
            type="button"
            title="Judul H2"
            aria-label="Judul H2"
            onClick={() => exec('formatBlock', 'H2')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Heading2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Subjudul H3"
            aria-label="Subjudul H3"
            onClick={() => exec('formatBlock', 'H3')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Heading3 className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" aria-hidden="true" />

          <button
            type="button"
            title="Tebal"
            aria-label="Tebal"
            onClick={() => exec('bold')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Bold className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Miring"
            aria-label="Miring"
            onClick={() => exec('italic')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Italic className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Garis Bawah"
            aria-label="Garis Bawah"
            onClick={() => exec('underline')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Underline className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Coret"
            aria-label="Coret"
            onClick={() => exec('strikeThrough')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Strikethrough className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" aria-hidden="true" />

          <button
            type="button"
            title="Daftar Poin"
            aria-label="Daftar Poin"
            onClick={() => exec('insertUnorderedList')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <List className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Daftar Bernomor"
            aria-label="Daftar Bernomor"
            onClick={() => exec('insertOrderedList')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <ListOrdered className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Kutipan"
            aria-label="Kutipan"
            onClick={() => exec('formatBlock', 'BLOCKQUOTE')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Quote className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" aria-hidden="true" />

          <button
            type="button"
            title="Rata Kiri"
            aria-label="Rata Kiri"
            onClick={() => exec('justifyLeft')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <AlignLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Rata Tengah"
            aria-label="Rata Tengah"
            onClick={() => exec('justifyCenter')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <AlignCenter className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Rata Kanan"
            aria-label="Rata Kanan"
            onClick={() => exec('justifyRight')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <AlignRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" aria-hidden="true" />

          <button
            type="button"
            title="Sisipkan Tautan"
            aria-label="Sisipkan Tautan"
            onClick={() => {
              setImagePopoverOpen(false);
              setLinkPopoverOpen((v) => !v);
            }}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Link2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Sisipkan Gambar URL"
            aria-label="Sisipkan Gambar URL"
            onClick={() => {
              setLinkPopoverOpen(false);
              setImagePopoverOpen((v) => !v);
            }}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="w-px h-5 bg-slate-300 mx-1" aria-hidden="true" />

          <button
            type="button"
            title="Urungkan (Undo)"
            aria-label="Urungkan"
            onClick={() => exec('undo')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Undo2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Ulangi (Redo)"
            aria-label="Ulangi"
            onClick={() => exec('redo')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <Redo2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            title="Bersihkan Format"
            aria-label="Bersihkan Format"
            onClick={() => exec('removeFormat')}
            disabled={sourceMode}
            className="p-1.5 rounded hover:bg-slate-200 text-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <RemoveFormatting className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setSourceMode((v) => !v)}
            className={`ml-auto px-2.5 py-1 text-xs font-medium rounded inline-flex items-center gap-1 cursor-pointer ${
              sourceMode
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Code className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{sourceMode ? 'Mode Visual' : 'HTML'}</span>
          </button>
        </div>

        {/* Inline Link Popover */}
        {linkPopoverOpen && !sourceMode && (
          <form
            onSubmit={handleInsertLink}
            className="p-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center gap-2"
          >
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://contoh.sch.id"
              className="flex-1 min-w-[200px] px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-md"
            />
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-md cursor-pointer"
            >
              Terapkan Tautan
            </button>
            <button
              type="button"
              onClick={() => setLinkPopoverOpen(false)}
              className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Batal
            </button>
          </form>
        )}

        {/* Inline Image Popover */}
        {imagePopoverOpen && !sourceMode && (
          <form
            onSubmit={handleInsertImage}
            className="p-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center gap-2"
          >
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/src/assets/images/... atau URL gambar"
              className="flex-1 min-w-[200px] px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-md"
            />
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-md cursor-pointer"
            >
              Sisipkan Gambar
            </button>
            <button
              type="button"
              onClick={() => setImagePopoverOpen(false)}
              className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Batal
            </button>
          </form>
        )}

        {/* Editor Area */}
        {sourceMode ? (
          <textarea
            aria-label={`${label} kode HTML`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`w-full p-4 text-xs font-mono-tabular text-slate-800 bg-slate-50 focus:outline-none ${minHeightClass}`}
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label={label}
            onInput={(e) => onChange(e.currentTarget.innerHTML)}
            className={`p-4 text-sm text-slate-900 school-prose focus:outline-none ${minHeightClass}`}
          />
        )}
      </div>
    </div>
  );
}
