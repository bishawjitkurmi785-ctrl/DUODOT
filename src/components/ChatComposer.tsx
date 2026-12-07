import React, { useEffect, useRef, useState } from 'react';
import {
  Image as ImageIcon,
  Link2,
  Mic,
  Paperclip,
  Send,
  Square,
  X,
} from 'lucide-react';
import { ASSET_SNEAKERS } from '../data/seedData';
import type { Attachment } from '../types/duodot';

interface ChatComposerProps {
  onSend: (text: string, attachments: Attachment[]) => void;
  disabled?: boolean;
  placeholder?: string;
  showSamplePhotoShortcut?: boolean;
}

export const ChatComposer: React.FC<ChatComposerProps> = ({
  onSend,
  disabled = false,
  placeholder = 'Create an advertisement for my new summer collection...',
  showSamplePhotoShortcut = false,
}) => {
  const [text, setText] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [linkBarOpen, setLinkBarOpen] = useState(false);
  const [linkInput, setLinkInput] = useState('');
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const handleFilesSelected = (files: FileList | null, forceType?: 'image' | 'file') => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const isImage = forceType === 'image' || file.type.startsWith('image/');
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      const sizeLabel = sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;

      if (isImage) {
        const reader = new FileReader();
        reader.onload = () => {
          setAttachments((prev) => [
            ...prev,
            {
              id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              type: 'image',
              name: file.name,
              previewUrl: typeof reader.result === 'string' ? reader.result : undefined,
              sizeLabel,
            },
          ]);
        };
        reader.readAsDataURL(file);
      } else {
        setAttachments((prev) => [
          ...prev,
          {
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            type: 'file',
            name: file.name,
            sizeLabel,
          },
        ]);
      }
    });
  };

  const handleAttachSampleSneaker = () => {
    const alreadyAttached = attachments.some((a) => a.previewUrl === ASSET_SNEAKERS);
    if (alreadyAttached) return;
    setAttachments((prev) => [
      ...prev,
      {
        id: `att-sample-${Date.now()}`,
        type: 'image',
        name: 'minimalist-white-sneakers.jpg',
        previewUrl: ASSET_SNEAKERS,
        sizeLabel: 'Sample product',
      },
    ]);
  };

  const handleAttachLink = () => {
    const raw = linkInput.trim();
    if (!raw) return;
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    setAttachments((prev) => [
      ...prev,
      {
        id: `att-link-${Date.now()}`,
        type: 'link',
        name: normalized.replace(/^https?:\/\//i, ''),
        url: normalized,
      },
    ]);
    setLinkInput('');
    setLinkBarOpen(false);
  };

  const startVoiceRecording = async () => {
    setRecording(true);
    setRecordSeconds(0);
    timerRef.current = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        recorder.start();
      }
    } catch {
      // Headless or mic-denied fallback still captures a simulated voice instruction cleanly
    }
  };

  const stopVoiceRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current) {
      try {
        mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
        if (mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
      } catch {
        // ignore cleanup errors
      }
      mediaRecorderRef.current = null;
    }
    const duration = Math.max(2, recordSeconds);
    setRecording(false);
    setRecordSeconds(0);

    setAttachments((prev) => [
      ...prev,
      {
        id: `att-voice-${Date.now()}`,
        type: 'voice',
        name: `Voice note (${duration}s)`,
        durationSec: duration,
        transcript: 'Target young shoppers in Bengaluru with a daily budget of ₹500.',
      },
    ]);
    if (!text.trim()) {
      setText('Create an advertisement from my voice instructions for ₹500/day in Bengaluru.');
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const submitMessage = () => {
    if (disabled) return;
    const trimmed = text.trim();
    if (!trimmed && attachments.length === 0) return;
    const finalPrompt =
      trimmed || 'Create an advertisement using the attached product materials.';
    onSend(finalPrompt, attachments);
    setText('');
    setAttachments([]);
    setLinkBarOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitMessage();
    }
  };

  const canSend = !disabled && (text.trim().length > 0 || attachments.length > 0);

  return (
    <div className="w-full rounded-2xl bg-white dark:bg-[#161829] border border-slate-200/90 dark:border-white/12 shadow-[0_10px_32px_rgba(17,19,34,0.06)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.35)] transition-colors">
      {/* Hidden native file inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFilesSelected(e.target.files, 'image');
          e.target.value = '';
        }}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.csv,.txt,.doc,.docx,.png,.jpg,.jpeg,.webp"
        className="hidden"
        onChange={(e) => {
          handleFilesSelected(e.target.files, 'file');
          e.target.value = '';
        }}
      />

      {/* Attachment Preview Tray */}
      {attachments.length > 0 && (
        <div className="px-4 pt-4 flex flex-wrap items-center gap-2.5">
          {attachments.map((att) =>
            att.type === 'image' && att.previewUrl ? (
              <div
                key={att.id}
                className="relative group w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/5 shrink-0"
              >
                <img
                  src={att.previewUrl}
                  alt={att.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeAttachment(att.id)}
                  aria-label={`Remove image ${att.name}`}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-950 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div
                key={att.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/8 border border-slate-200/80 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200"
              >
                {att.type === 'link' ? (
                  <Link2 className="w-3.5 h-3.5 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
                ) : att.type === 'voice' ? (
                  <Mic className="w-3.5 h-3.5 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
                ) : (
                  <Paperclip className="w-3.5 h-3.5 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
                )}
                <span className="max-w-[180px] truncate font-medium">{att.name}</span>
                <button
                  type="button"
                  onClick={() => removeAttachment(att.id)}
                  aria-label={`Remove ${att.name}`}
                  className="p-0.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          )}
        </div>
      )}

      {/* Textarea */}
      <div className="px-4 pt-3.5 pb-2">
        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Ask Duodot about your advertising"
          className="w-full resize-none bg-transparent text-[15px] leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
        />
      </div>

      {/* Inline Link Input Bar */}
      {linkBarOpen && (
        <div className="mx-4 mb-3 p-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-wrap sm:flex-nowrap items-center gap-2">
          <Link2 className="w-4 h-4 text-slate-400 ml-1.5 shrink-0" />
          <input
            type="url"
            value={linkInput}
            onChange={(e) => setLinkInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAttachLink();
              }
            }}
            placeholder="https://yourstore.com/product"
            aria-label="Website or product URL"
            className="flex-1 min-w-[160px] bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none py-1"
          />
          <button
            type="button"
            onClick={handleAttachLink}
            className="px-3 py-1.5 rounded-lg bg-[#5538EE] text-white text-xs font-medium hover:bg-[#462CD0] transition-colors whitespace-nowrap"
          >
            Attach Link
          </button>
          <button
            type="button"
            onClick={() => setLinkBarOpen(false)}
            aria-label="Close link input"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Voice Recording Bar */}
      {recording && (
        <div className="mx-4 mb-3 px-3.5 py-2.5 rounded-xl bg-[#5538EE]/8 dark:bg-[#5538EE]/15 border border-[#5538EE]/25 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Mic className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF]" />
            <span className="text-xs font-medium text-slate-800 dark:text-slate-100">
              Listening to your voice instructions...{' '}
              <span className="font-mono-num text-[#5538EE] dark:text-[#A89CFF]">
                0:{recordSeconds < 10 ? `0${recordSeconds}` : recordSeconds}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={stopVoiceRecording}
            className="px-3 py-1.5 rounded-lg bg-[#5538EE] text-white text-xs font-medium flex items-center gap-1.5 hover:bg-[#462CD0] transition-colors whitespace-nowrap"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>Stop &amp; Attach</span>
          </button>
        </div>
      )}

      {/* Bottom Toolbar */}
      <div className="px-3.5 pb-3.5 pt-1 flex items-end justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap flex-1 min-w-0">
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <ImageIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Image</span>
          </button>

          <button
            type="button"
            onClick={recording ? stopVoiceRecording : startVoiceRecording}
            className={`h-9 px-3 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              recording
                ? 'border-[#5538EE] bg-[#5538EE]/10 text-[#5538EE] dark:text-[#A89CFF]'
                : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Mic className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Voice</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Paperclip className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>File</span>
          </button>

          <button
            type="button"
            onClick={() => setLinkBarOpen((prev) => !prev)}
            className={`h-9 px-3 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              linkBarOpen
                ? 'border-[#5538EE] bg-[#5538EE]/10 text-[#5538EE] dark:text-[#A89CFF]'
                : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200'
            }`}
          >
            <Link2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Link</span>
          </button>

          {showSamplePhotoShortcut && (
            <button
              type="button"
              onClick={handleAttachSampleSneaker}
              className="h-9 px-3 rounded-xl border border-dashed border-slate-300 dark:border-white/15 hover:border-[#5538EE] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#5538EE] dark:hover:text-[#A89CFF] transition-colors whitespace-nowrap"
            >
              + Sample sneaker photo
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={submitMessage}
          disabled={!canSend}
          aria-label="Send message"
          className={`h-10 w-10 rounded-full flex items-center justify-center transition-all shrink-0 ${
            canSend
              ? 'bg-[#5538EE] hover:bg-[#462CD0] text-white shadow-sm cursor-pointer'
              : 'bg-slate-200 dark:bg-white/10 text-slate-400 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
