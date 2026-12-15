import React, { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface EditableTextProps {
  id: string;
  defaultValue: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  multiline?: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({
  id,
  defaultValue,
  as = 'span',
  className = '',
  multiline = false,
}) => {
  const { devUnlocked, getText, setEditableText, showToast } = useApp();
  const [editing, setEditing] = useState(false);
  const currentValue = getText(id, defaultValue);
  const [draft, setDraft] = useState(currentValue);

  const commit = () => {
    setEditableText(id, draft);
    setEditing(false);
    showToast('Saved live edit');
  };

  if (devUnlocked && editing) {
    return (
      <span
        className="inline-flex items-center gap-1.5 align-middle max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {multiline ? (
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            autoFocus
            className="w-full min-w-[240px] rounded-lg border border-[#B8924A] bg-white dark:bg-[#041410] px-2.5 py-1.5 text-sm text-[#082920] dark:text-[#F5F1E6] focus:outline-none"
          />
        ) : (
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commit();
              }
              if (e.key === 'Escape') setEditing(false);
            }}
            autoFocus
            className="min-w-[140px] rounded-lg border border-[#B8924A] bg-white dark:bg-[#041410] px-2.5 py-1 text-sm text-[#082920] dark:text-[#F5F1E6] focus:outline-none"
          />
        )}
        <button
          type="button"
          onClick={commit}
          aria-label="Save edit"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#082920] text-white dark:bg-[#DFC082] dark:text-[#041410]"
        >
          <Check className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setEditing(false)}
          aria-label="Cancel edit"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#082920]/20 dark:border-[#DFC082]/30 text-xs"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </span>
    );
  }

  const Tag = as;

  if (!devUnlocked) {
    return <Tag className={className}>{currentValue}</Tag>;
  }

  return (
    <Tag
      onClick={(e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDraft(currentValue);
        setEditing(true);
      }}
      title="Click to edit inline"
      className={`${className} group/edit cursor-pointer rounded-md outline-dashed outline-1 outline-[#B8924A]/45 hover:outline-[#B8924A] hover:bg-[#B8924A]/10 px-1 -mx-1 transition`}
    >
      {currentValue}
      <Pencil className="inline-block ms-1 h-3 w-3 opacity-55 group-hover/edit:opacity-100 text-[#B8924A] dark:text-[#DFC082]" />
    </Tag>
  );
};
