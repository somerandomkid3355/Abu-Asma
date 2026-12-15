import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Camera,
  Check,
  ExternalLink,
  ImagePlus,
  MapPin,
  Pencil,
  Plus,
  QrCode,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CustomTile, EditableLocationData } from '../types/app';

function compressImageFile(file: File, maxDim = 1080): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------------- 1. EditableImage ---------------- */
interface EditableImageProps {
  id: string;
  defaultSrc: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackTitle?: string;
}

export const EditableImage: React.FC<EditableImageProps> = ({
  id,
  defaultSrc,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackTitle,
}) => {
  const { devUnlocked, getImage, setEditableImage, showToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const activeSrc = getImage(id, defaultSrc);
  const [urlDraft, setUrlDraft] = useState(activeSrc);

  useEffect(() => {
    setImgError(false);
    setUrlDraft(activeSrc);
  }, [activeSrc]);

  const handleUpload = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setEditableImage(id, dataUrl);
      setModalOpen(false);
      showToast('Photo updated live');
    } catch {
      showToast('Could not read selected image');
    }
  };

  return (
    <>
      <div className={`relative ${wrapperClassName}`}>
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#082920] to-[#0B261E] p-4 text-center text-[#F5F1E6]">
            <ImagePlus className="h-6 w-6 text-[#DFC082]" />
            <span className="mt-1.5 text-xs font-medium">{fallbackTitle || alt}</span>
          </div>
        ) : (
          <img
            src={activeSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={className}
          />
        )}

        {devUnlocked && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setUrlDraft(activeSrc);
              setModalOpen(true);
            }}
            aria-label={`Edit image: ${alt}`}
            title="Upload or replace image"
            className="no-print absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-lg border border-[#DFC082]/60 bg-[#041410]/85 px-2.5 py-1.5 text-[11px] font-semibold text-[#F5F1E6] shadow-md hover:bg-[#082920]"
          >
            <Camera className="h-3.5 w-3.5 text-[#DFC082]" />
            <span>Edit Photo</span>
          </button>
        )}
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edit Photo: ${alt}`}
          onClick={(e) => {
            e.stopPropagation();
            setModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-2xl text-start"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Update Photo
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close photo editor"
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] px-4 py-4 text-xs font-semibold text-[#082920] dark:text-[#DFC082]">
              <Upload className="h-4 w-4" />
              <span>Upload Image from Phone / PC</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleUpload(e.target.files?.[0])}
              />
            </label>

            <div>
              <label className="block text-xs font-semibold mb-1.5 text-[#5C6B66] dark:text-[#A9BDB5]">
                Or Paste Any Image URL
              </label>
              <input
                type="url"
                value={urlDraft}
                onChange={(e) => setUrlDraft(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex flex-wrap justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditableImage(id, null);
                  setModalOpen(false);
                  showToast('Restored default photo');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 px-3.5 py-2 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default
              </button>
              <button
                type="button"
                onClick={() => {
                  if (urlDraft.trim()) {
                    setEditableImage(id, urlDraft.trim());
                    setModalOpen(false);
                    showToast('Photo URL saved');
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <Check className="h-3.5 w-3.5" />
                Save Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/* ---------------- 2. EditableLocation ---------------- */
interface EditableLocationProps {
  id: string;
  defaultLocation: EditableLocationData;
  buttonLabel?: string;
  compact?: boolean;
}

export const EditableLocation: React.FC<EditableLocationProps> = ({
  id,
  defaultLocation,
  buttonLabel = 'Open in Google Maps',
  compact = false,
}) => {
  const { devUnlocked, getLocation, setEditableLocation, showToast } = useApp();
  const loc = getLocation(id, defaultLocation);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<EditableLocationData>(loc);

  if (devUnlocked && editing) {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="rounded-2xl border border-[#B8924A] bg-[#F6F2E7] dark:bg-[#041410] p-4 space-y-2.5 text-start"
      >
        <p className="text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
          Edit Location &amp; Google Maps Pin
        </p>
        <input
          type="text"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          placeholder="Place Name"
          aria-label="Place Name"
          className="w-full rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-white dark:bg-[#0B261E] px-3 py-1.5 text-xs font-semibold"
        />
        <input
          type="text"
          value={draft.note}
          onChange={(e) => setDraft({ ...draft, note: e.target.value })}
          placeholder="Neighborhood / Landmark Note"
          aria-label="Neighborhood Note"
          className="w-full rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-white dark:bg-[#0B261E] px-3 py-1.5 text-xs"
        />
        <input
          type="url"
          value={draft.mapsUrl}
          onChange={(e) => setDraft({ ...draft, mapsUrl: e.target.value })}
          placeholder="https://maps.app.goo.gl/..."
          aria-label="Google Maps URL"
          className="w-full rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-white dark:bg-[#0B261E] px-3 py-1.5 text-xs"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded-lg border border-[#082920]/20 px-3 py-1.5 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setEditableLocation(id, draft);
              setEditing(false);
              showToast('Location & Google Maps pin saved');
            }}
            className="rounded-lg bg-[#082920] dark:bg-[#DFC082] px-3 py-1.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            Save Pin
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? 'flex flex-wrap items-center gap-2' : 'space-y-2'}>
      {!compact && (
        <div>
          <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">{loc.name}</p>
          {loc.note && (
            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">{loc.note}</p>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={loc.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95 whitespace-nowrap"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{compact ? loc.name : buttonLabel}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
        {devUnlocked && (
          <button
            type="button"
            onClick={() => {
              setDraft(loc);
              setEditing(true);
            }}
            className="no-print inline-flex items-center gap-1 rounded-xl border border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] px-3 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
          >
            <Pencil className="h-3 w-3" />
            <span>Edit Location</span>
          </button>
        )}
      </div>
    </div>
  );
};

/* ---------------- 3. EditableQR ---------------- */
interface EditableQRProps {
  id: string;
  defaultPayload: string;
  title?: string;
  sizeClass?: string;
}

export const EditableQR: React.FC<EditableQRProps> = ({
  id,
  defaultPayload,
  title = 'QR Code',
  sizeClass = 'h-28 w-28',
}) => {
  const { devUnlocked, getQR, setEditableQR, showToast } = useApp();
  const qrData = getQR(id, defaultPayload);
  const [generatedUrl, setGeneratedUrl] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [payloadDraft, setPayloadDraft] = useState(qrData.payload);

  useEffect(() => {
    let active = true;
    if (qrData.customImageUrl) return;
    QRCode.toDataURL(qrData.payload || defaultPayload, {
      width: 180,
      margin: 1,
      color: { dark: '#082920', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setGeneratedUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [qrData.payload, qrData.customImageUrl, defaultPayload]);

  const handleUploadQrImage = async (file?: File) => {
    if (!file) return;
    const imgUrl = await compressImageFile(file, 640);
    setEditableQR(id, { payload: payloadDraft, customImageUrl: imgUrl });
    setModalOpen(false);
    showToast('Custom QR image saved');
  };

  const displaySrc = qrData.customImageUrl || generatedUrl;

  return (
    <>
      <div className="relative inline-flex flex-col items-center gap-1.5">
        {displaySrc ? (
          <img
            src={displaySrc}
            alt={title}
            referrerPolicy="no-referrer"
            className={`${sizeClass} rounded-xl border border-[#082920]/15 bg-white p-1.5 object-contain`}
          />
        ) : (
          <div className={`${sizeClass} rounded-xl bg-[#EDE6D5]`} />
        )}
        {devUnlocked && (
          <button
            type="button"
            onClick={() => {
              setPayloadDraft(qrData.payload);
              setModalOpen(true);
            }}
            className="no-print inline-flex items-center gap-1 rounded-lg border border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] px-2.5 py-1 text-[11px] font-semibold text-[#B8924A] dark:text-[#DFC082]"
          >
            <QrCode className="h-3 w-3" />
            <span>Edit QR</span>
          </button>
        )}
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${title}`}
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Edit {title}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close QR editor"
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#082920]/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5 text-[#5C6B66] dark:text-[#A9BDB5]">
                Encoded QR Payload / Link / IBAN Text
              </label>
              <textarea
                rows={3}
                value={payloadDraft}
                onChange={(e) => setPayloadDraft(e.target.value)}
                className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-xs font-mono"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] px-4 py-3 text-xs font-semibold text-[#082920] dark:text-[#DFC082]">
              <Upload className="h-4 w-4" />
              <span>Or Upload Custom QR Image (Bank / WhatsApp)</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleUploadQrImage(e.target.files?.[0])}
              />
            </label>

            <div className="flex flex-wrap justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditableQR(id, null);
                  setModalOpen(false);
                  showToast('QR reset to live payload');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/15 px-3.5 py-2 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditableQR(id, { payload: payloadDraft.trim() || defaultPayload });
                  setModalOpen(false);
                  showToast('QR payload updated');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <Check className="h-3.5 w-3.5" />
                Save QR Payload
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/* ---------------- 4. CustomTilesSection ("+ Add Tile / Info Block") ---------------- */
export const CustomTilesSection: React.FC<{ sectionId: string }> = ({ sectionId }) => {
  const { devUnlocked, getCustomTiles, addCustomTile, deleteCustomTile, showToast } = useApp();
  const tiles = getCustomTiles(sectionId);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<Omit<CustomTile, 'id'>>({
    title: '',
    subtitle: '',
    badge: '',
    linkLabel: '',
    linkUrl: '',
  });

  if (!devUnlocked && tiles.length === 0) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addCustomTile(sectionId, {
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      badge: form.badge?.trim() || undefined,
      linkLabel: form.linkLabel?.trim() || undefined,
      linkUrl: form.linkUrl?.trim() || undefined,
    });
    setForm({ title: '', subtitle: '', badge: '', linkLabel: '', linkUrl: '' });
    setAdding(false);
    showToast('Custom tile added');
  };

  return (
    <div className="space-y-4">
      {tiles.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiles.map((tile) => (
            <div
              key={tile.id}
              className="relative rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 space-y-2 shadow-sm"
            >
              {tile.badge && (
                <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                  {tile.badge}
                </p>
              )}
              <h4 className="font-display text-xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                {tile.title}
              </h4>
              {tile.subtitle && (
                <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                  {tile.subtitle}
                </p>
              )}
              {tile.linkUrl && (
                <a
                  href={tile.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#082920] dark:text-[#DFC082] hover:underline pt-1"
                >
                  <span>{tile.linkLabel || 'Open Link'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {devUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    deleteCustomTile(sectionId, tile.id);
                    showToast('Tile removed');
                  }}
                  aria-label={`Delete tile ${tile.title}`}
                  className="no-print absolute top-3 right-3 h-7 w-7 inline-flex items-center justify-center rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {devUnlocked && !adding && (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="no-print inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] px-4 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Tile / Info Block</span>
        </button>
      )}

      {devUnlocked && adding && (
        <form
          onSubmit={handleSave}
          className="no-print rounded-2xl border border-[#B8924A] bg-[#FFFFFF] dark:bg-[#0B261E] p-5 space-y-3"
        >
          <p className="text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
            New Custom Card for This Section
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Card Title *"
              className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              placeholder="Optional Eyebrow / City Note"
              className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
            />
          </div>
          <textarea
            rows={2}
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            placeholder="Details, instructions, timings, or notes..."
            className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={form.linkLabel}
              onChange={(e) => setForm({ ...form, linkLabel: e.target.value })}
              placeholder="Optional Button Label"
              className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
            />
            <input
              type="url"
              value={form.linkUrl}
              onChange={(e) => setForm({ ...form, linkUrl: e.target.value })}
              placeholder="Optional URL / Google Maps Pin"
              className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded-xl border border-[#082920]/20 px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              Add Tile
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
