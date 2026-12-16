import { useRef, useState } from 'react';
import { CheckCircle2, Loader2, Trash2, UploadCloud, X, AlertCircle } from 'lucide-react';
import { api } from '../services/api.js';
import { resolveImgUrl } from '../utils/imageUrl.js';

const FALLBACK_IMG = '/images/tn_gated_community_plots_1794897580657.jpg';

export function ImageUploader({
  label = 'Upload Image',
  value = '',
  onChange,
  multiple = false,
  values = [],
  onMultipleChange,
  helperText,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const fileInputRef = useRef(null);

  const showSuccess = (msg) => {
    setUploadSuccess(msg);
    setTimeout(() => setUploadSuccess(''), 3000);
  };

  const processSingleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP, GIF).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setUploadError('File size must be under 15MB.');
      return;
    }

    setUploading(true);
    setUploadError('');
    setUploadSuccess('');
    try {
      const res = await api.uploadImage(file);
      if (res && res.url) {
        if (onChange) onChange(res.url);
        showSuccess(`✅ "${file.name}" uploaded successfully!`);
      } else {
        throw new Error('Upload response is missing the image URL.');
      }
    } catch (err) {
      setUploadError(
        err.message?.includes('Failed to fetch')
          ? '❌ Cannot connect to backend. Make sure the server is running on port 5000.'
          : err.message || 'Image upload failed. Please try again.'
      );
    } finally {
      setUploading(false);
    }
  };

  const processMultipleFiles = async (files) => {
    if (!files || files.length === 0) return;
    const fileArr = Array.from(files);
    const oversized = fileArr.find((f) => f.size > 15 * 1024 * 1024);
    if (oversized) {
      setUploadError(`"${oversized.name}" exceeds the 15MB limit.`);
      return;
    }
    const invalid = fileArr.find((f) => !f.type.startsWith('image/'));
    if (invalid) {
      setUploadError(`"${invalid.name}" is not a valid image file.`);
      return;
    }

    setUploading(true);
    setUploadError('');
    setUploadSuccess('');
    try {
      const res = await api.uploadMultipleImages(files);
      if (res && res.urls && res.urls.length > 0) {
        const newUrls = [...(values || []), ...res.urls];
        if (onMultipleChange) onMultipleChange(newUrls);
        showSuccess(`✅ ${res.urls.length} image(s) uploaded successfully!`);
      } else {
        throw new Error('Upload response is missing the image URLs.');
      }
    } catch (err) {
      setUploadError(
        err.message?.includes('Failed to fetch')
          ? '❌ Cannot connect to backend. Make sure the server is running on port 5000.'
          : err.message || 'Failed to upload images. Please try again.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (multiple) {
        processMultipleFiles(e.dataTransfer.files);
      } else {
        processSingleFile(e.dataTransfer.files[0]);
      }
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      if (multiple) {
        processMultipleFiles(e.target.files);
      } else {
        processSingleFile(e.target.files[0]);
      }
    }
    // Reset so the same file can be re-uploaded
    e.target.value = '';
  };

  const removeSingleImage = () => {
    if (onChange) onChange('');
    setUploadSuccess('');
    setUploadError('');
  };

  const removeMultipleImage = (indexToRemove) => {
    if (onMultipleChange && values) {
      onMultipleChange(values.filter((_, idx) => idx !== indexToRemove));
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
            {label}
          </label>
          {helperText && <span className="text-[11px] text-slate-400">{helperText}</span>}
        </div>
      )}

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/png, image/jpeg, image/webp, image/gif, image/svg+xml"
        multiple={multiple}
        className="hidden"
      />

      {/* ── Single Mode: show preview when value exists and not uploading ── */}
      {!multiple && value && !uploading ? (
        <div className="relative group bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-4">
          {/* Preview thumbnail */}
          <div className="w-20 h-20 rounded-lg bg-slate-200 overflow-hidden shrink-0 border border-slate-200">
            <img
              src={resolveImgUrl(value, FALLBACK_IMG)}
              alt="Uploaded preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                if (
                  !e.currentTarget.dataset.triedBackend &&
                  value?.startsWith('/uploads/') &&
                  window.location.hostname === 'localhost' &&
                  !e.currentTarget.src.includes('localhost:5000')
                ) {
                  e.currentTarget.dataset.triedBackend = 'true';
                  e.currentTarget.src = `http://localhost:5000${value}`;
                  return;
                }
                if (e.currentTarget.src !== window.location.origin + FALLBACK_IMG) {
                  e.currentTarget.src = FALLBACK_IMG;
                }
              }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 mb-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Image Attached</span>
            </div>
            <p className="text-xs text-slate-500 font-mono truncate" title={value}>
              {value}
            </p>
            <div className="flex items-center gap-3 mt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[11px] font-bold text-[#0B2347] hover:text-[#DEB152] transition-colors"
              >
                Change Image
              </button>
              <button
                type="button"
                onClick={removeSingleImage}
                className="text-[11px] font-bold text-red-600 hover:text-red-700 transition-colors inline-flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ── Drag & Drop Dropzone (single or multiple when no image yet) ── */
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !uploading && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-150 ${
            uploading
              ? 'cursor-not-allowed border-slate-200 bg-slate-50'
              : isDragging
              ? 'cursor-copy border-[#DEB152] bg-[#FBF4E4]/40 scale-[1.01]'
              : 'cursor-pointer border-slate-300 hover:border-[#0B2347] bg-slate-50/70 hover:bg-slate-50'
          }`}
        >
          {uploading ? (
            <div className="py-3 flex flex-col items-center justify-center space-y-2">
              <Loader2 className="w-8 h-8 text-[#0B2347] animate-spin" />
              <p className="text-xs font-bold text-[#0B2347]">Uploading image…</p>
              <p className="text-[11px] text-slate-400">Saving to server /uploads directory</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-2 select-none">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-xs border border-slate-200">
                <UploadCloud className="w-6 h-6 text-[#A8761E]" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">
                  <span className="text-[#0B2347] underline underline-offset-2">Click to upload</span>
                  {' '}or drag and drop
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  PNG, JPG, WebP, GIF — up to 15 MB
                  {multiple ? ' · Multiple files allowed' : ''}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Multiple Mode: Grid of uploaded image thumbnails ── */}
      {multiple && values && values.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {values.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video"
            >
              <img
                src={resolveImgUrl(url, FALLBACK_IMG)}
                alt={`Uploaded photo ${idx + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (
                    !e.currentTarget.dataset.triedBackend &&
                    url?.startsWith('/uploads/') &&
                    window.location.hostname === 'localhost' &&
                    !e.currentTarget.src.includes('localhost:5000')
                  ) {
                    e.currentTarget.dataset.triedBackend = 'true';
                    e.currentTarget.src = `http://localhost:5000${url}`;
                    return;
                  }
                  if (e.currentTarget.src !== window.location.origin + FALLBACK_IMG) {
                    e.currentTarget.src = FALLBACK_IMG;
                  }
                }}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeMultipleImage(idx);
                }}
                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-md transition-opacity"
                title="Remove this image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <span className="absolute bottom-1 left-1 text-[9px] font-bold bg-black/50 text-white px-1.5 py-0.5 rounded">
                {idx + 1}
              </span>
            </div>
          ))}
          {/* Add more button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="aspect-video rounded-xl border-2 border-dashed border-slate-300 hover:border-[#0B2347] bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1 text-slate-400 hover:text-[#0B2347] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UploadCloud className="w-5 h-5" />
            <span className="text-[10px] font-bold">Add More</span>
          </button>
        </div>
      )}

      {/* Success Message */}
      {uploadSuccess && (
        <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5 mt-1 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          {uploadSuccess}
        </p>
      )}

      {/* Error Message */}
      {uploadError && (
        <div className="flex items-start gap-2 mt-1 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
          <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
          <p className="text-xs text-red-700 font-medium">{uploadError}</p>
        </div>
      )}
    </div>
  );
}
