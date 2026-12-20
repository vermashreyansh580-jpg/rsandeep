import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  FolderPlus,
  ImagePlus,
  Loader2,
  Pencil,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { CategoryItem, PhotoItem, PhotosChunkResponse } from '../types';

interface AdminGalleryTabProps {
  token: string;
  categories: CategoryItem[];
  onContentChange: () => Promise<void>;
  flash: (msg: string) => void;
  setErrorMsg: (msg: string) => void;
  apiCall: (url: string, options?: RequestInit) => Promise<any>;
}

interface QueuedFile {
  localId: string;
  file: File;
  title: string;
  isHero: boolean;
}

const ADMIN_CHUNK_LIMIT = 24;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function cleanTitleFromFilename(name: string): string {
  return name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Studio Photo';
}

export default function AdminGalleryTab({
  token,
  categories,
  onContentChange,
  flash,
  setErrorMsg,
  apiCall,
}: AdminGalleryTabProps) {
  // Album creation & editing state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [editingCatId, setEditingCatId] = useState<number | null>(null);
  const [editCatName, setEditCatName] = useState('');
  const [editCatDesc, setEditCatDesc] = useState('');
  const [deletingCat, setDeletingCat] = useState<CategoryItem | null>(null);
  const [deleteCatMode, setDeleteCatMode] = useState<'move' | 'delete'>('move');
  const [deleteCatMoveTo, setDeleteCatMoveTo] = useState('');

  // Multi-image batch uploader state
  const [uploadCategory, setUploadCategory] = useState(categories[0]?.name || 'Bridal');
  const [queue, setQueue] = useState<QueuedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progressLabel, setProgressLabel] = useState('');
  const [progressPct, setProgressPct] = useState(0);

  // Optional add-by-URL state
  const [showUrlForm, setShowUrlForm] = useState(false);
  const [urlTitle, setUrlTitle] = useState('');
  const [urlValue, setUrlValue] = useState('');
  const [urlCategory, setUrlCategory] = useState(categories[0]?.name || 'Bridal');
  const [urlHero, setUrlHero] = useState(false);

  // Existing photos browser (chunked) + multi-select
  const [filterCat, setFilterCat] = useState('All');
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [totalPhotos, setTotalPhotos] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [bulkMoveTarget, setBulkMoveTarget] = useState(categories[0]?.name || 'Bridal');

  // Inline edit photo state
  const [editingPhoto, setEditingPhoto] = useState<PhotoItem | null>(null);
  const [editPhotoTitle, setEditPhotoTitle] = useState('');
  const [editPhotoCat, setEditPhotoCat] = useState('');
  const [editPhotoHero, setEditPhotoHero] = useState(false);

  useEffect(() => {
    if (categories.length === 0) return;
    if (!categories.some((c) => c.name === uploadCategory)) {
      setUploadCategory(categories[0].name);
    }
    if (!categories.some((c) => c.name === urlCategory)) {
      setUrlCategory(categories[0].name);
    }
    if (!categories.some((c) => c.name === bulkMoveTarget)) {
      setBulkMoveTarget(categories[0].name);
    }
  }, [categories, uploadCategory, urlCategory, bulkMoveTarget]);

  const fetchAdminPhotos = useCallback(async (cat: string, offset: number, append: boolean) => {
    setLoadingPhotos(true);
    try {
      const qs = new URLSearchParams({
        category: cat,
        offset: String(offset),
        limit: String(ADMIN_CHUNK_LIMIT),
      });
      const res = await fetch(`/api/photos?${qs.toString()}`);
      if (!res.ok) throw new Error('Failed to load photos.');
      const data = (await res.json()) as PhotosChunkResponse;
      setPhotos((prev) => {
        if (!append) return data.photos;
        const seen = new Set(prev.map((p) => p.id));
        return [...prev, ...data.photos.filter((p) => !seen.has(p.id))];
      });
      setTotalPhotos(data.total);
      setHasMore(data.hasMore);
    } catch {
      setErrorMsg('Failed to load gallery photos.');
    } finally {
      setLoadingPhotos(false);
    }
  }, [setErrorMsg]);

  useEffect(() => {
    setSelectedIds(new Set());
    void fetchAdminPhotos(filterCat, 0, false);
  }, [filterCat, fetchAdminPhotos]);

  const refreshAll = async () => {
    await onContentChange();
    await fetchAdminPhotos(filterCat, 0, false);
    setSelectedIds(new Set());
  };

  // ----- Album / Category Handlers -----
  const handleCreateCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      const created = await apiCall('/api/admin/categories', {
        method: 'POST',
        body: JSON.stringify({ name: newCatName.trim(), description: newCatDesc.trim() }),
      });
      setNewCatName('');
      setNewCatDesc('');
      if (created?.name) {
        setUploadCategory(created.name);
        setFilterCat(created.name);
      }
      await refreshAll();
      flash(`Album "${created?.name || newCatName}" created.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not create album.');
    }
  };

  const handleSaveCategoryEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingCatId === null) return;
    try {
      await apiCall(`/api/admin/categories/${editingCatId}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: editCatName.trim(),
          description: editCatDesc.trim(),
        }),
      });
      const updatedName = editCatName.trim();
      setEditingCatId(null);
      if (filterCat !== 'All') setFilterCat(updatedName);
      await refreshAll();
      flash('Album updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update album.');
    }
  };

  const handleConfirmDeleteCategory = async () => {
    if (!deletingCat) return;
    try {
      const params = new URLSearchParams({ mode: deleteCatMode });
      if (deleteCatMode === 'move' && deleteCatMoveTo) {
        params.set('moveTo', deleteCatMoveTo);
      }
      await apiCall(`/api/admin/categories/${deletingCat.id}?${params.toString()}`, {
        method: 'DELETE',
      });
      setDeletingCat(null);
      setFilterCat('All');
      await refreshAll();
      flash(`Album "${deletingCat.name}" deleted.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not delete album.');
    }
  };

  const handleSetAlbumCover = async (photo: PhotoItem) => {
    const cat = categories.find((c) => c.name.toLowerCase() === photo.category.toLowerCase());
    if (!cat) return;
    try {
      await apiCall(`/api/admin/categories/${cat.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: cat.name,
          description: cat.description,
          coverUrl: photo.thumbUrl || photo.url,
        }),
      });
      await onContentChange();
      flash(`Updated cover photo for "${cat.name}".`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update album cover.');
    }
  };

  // ----- Multi-file Chunked Binary Upload Pipeline (supports 60MB-200MB DSLR files) -----
  const handleSelectFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const valid: QueuedFile[] = [];
    const rejected: string[] = [];
    for (const file of files) {
      const isAllowed =
        ['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
        /\.(jpe?g|png|webp)$/i.test(file.name);
      if (!isAllowed) {
        rejected.push(`${file.name} (unsupported format)`);
        continue;
      }
      if (file.size > 300 * 1024 * 1024) {
        rejected.push(`${file.name} (exceeds 300 MB)`);
        continue;
      }
      valid.push({
        localId: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
        file,
        title: cleanTitleFromFilename(file.name),
        isHero: false,
      });
    }
    if (rejected.length > 0) {
      setErrorMsg(`Skipped: ${rejected.join(', ')}`);
    } else {
      setErrorMsg('');
    }
    setQueue((prev) => [...prev, ...valid]);
    e.target.value = '';
  };

  const uploadSingleFileInChunks = async (
    item: QueuedFile,
    fileIdx: number,
    totalFiles: number
  ): Promise<{ url: string; thumbUrl: string }> => {
    const defaultChunkSize = 4 * 1024 * 1024;
    const estChunks = Math.max(1, Math.ceil(item.file.size / defaultChunkSize));

    const initRes = await apiCall('/api/admin/uploads/init', {
      method: 'POST',
      body: JSON.stringify({
        filename: item.file.name,
        totalSize: item.file.size,
        totalChunks: estChunks,
      }),
    });
    const uploadId = initRes.uploadId as string;
    const chunkSize = Number(initRes.chunkSize) || defaultChunkSize;
    const totalChunks = Math.max(1, Math.ceil(item.file.size / chunkSize));

    try {
      for (let chunkIdx = 0; chunkIdx < totalChunks; chunkIdx++) {
        const start = chunkIdx * chunkSize;
        const end = Math.min(item.file.size, start + chunkSize);
        const blob = item.file.slice(start, end);

        const chunkRes = await fetch(`/api/admin/uploads/${uploadId}/chunk?index=${chunkIdx}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/octet-stream',
            Authorization: `Bearer ${token}`,
          },
          body: blob,
        });
        if (!chunkRes.ok) {
          const errData = await chunkRes.json().catch(() => ({}));
          throw new Error(errData.error || `Chunk ${chunkIdx + 1} failed.`);
        }
        const fileFraction = (chunkIdx + 1) / totalChunks;
        const overallPct = Math.round(((fileIdx + fileFraction) / totalFiles) * 100);
        setProgressPct(overallPct);
        setProgressLabel(
          `Uploading ${fileIdx + 1}/${totalFiles}: ${item.file.name} (chunk ${chunkIdx + 1}/${totalChunks})`
        );
      }

      setProgressLabel(`Optimizing ${fileIdx + 1}/${totalFiles}: ${item.file.name}...`);
      const completeRes = await apiCall(`/api/admin/uploads/${uploadId}/complete`, {
        method: 'POST',
      });
      return {
        url: completeRes.url as string,
        thumbUrl: (completeRes.thumbUrl || completeRes.url) as string,
      };
    } catch (err) {
      await fetch(`/api/admin/uploads/${uploadId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
      throw err;
    }
  };

  const handleUploadQueue = async () => {
    if (queue.length === 0 || uploading) return;
    if (!uploadCategory) {
      setErrorMsg('Please create or select an album first.');
      return;
    }
    setUploading(true);
    setErrorMsg('');
    setProgressPct(0);
    const createdItems: Array<{ title: string; category: string; url: string; thumbUrl: string; isHero: boolean }> = [];
    const failedNames: string[] = [];

    try {
      for (let i = 0; i < queue.length; i++) {
        const item = queue[i];
        try {
          const uploaded = await uploadSingleFileInChunks(item, i, queue.length);
          createdItems.push({
            title: item.title.trim() || cleanTitleFromFilename(item.file.name),
            category: uploadCategory,
            url: uploaded.url,
            thumbUrl: uploaded.thumbUrl,
            isHero: item.isHero,
          });
        } catch (err) {
          failedNames.push(`${item.file.name}: ${err instanceof Error ? err.message : 'failed'}`);
        }
      }

      if (createdItems.length > 0) {
        await apiCall('/api/admin/photos/bulk-create', {
          method: 'POST',
          body: JSON.stringify({
            category: uploadCategory,
            items: createdItems,
          }),
        });
      }

      setQueue([]);
      setProgressPct(100);
      setProgressLabel('');
      setFilterCat(uploadCategory);
      await refreshAll();

      if (failedNames.length > 0) {
        setErrorMsg(`Added ${createdItems.length} photos, but ${failedNames.length} failed (${failedNames[0]}).`);
      } else {
        flash(`Uploaded & optimized ${createdItems.length} full photo(s) into "${uploadCategory}".`);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Batch upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleAddByUrl = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await apiCall('/api/admin/photos', {
        method: 'POST',
        body: JSON.stringify({
          title: urlTitle.trim(),
          category: urlCategory,
          url: urlValue.trim(),
          isHero: urlHero,
        }),
      });
      setUrlTitle('');
      setUrlValue('');
      setUrlHero(false);
      await refreshAll();
      flash('Photo added to album.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not add photo.');
    }
  };

  // ----- Existing Photos Bulk & Single Handlers -----
  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAllLoaded = () => {
    if (selectedIds.size === photos.length && photos.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(photos.map((p) => p.id)));
    }
  };

  const handleBulkMove = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0 || !bulkMoveTarget) return;
    try {
      await apiCall('/api/admin/photos/bulk-move', {
        method: 'POST',
        body: JSON.stringify({ ids, category: bulkMoveTarget }),
      });
      await refreshAll();
      flash(`Moved ${ids.length} photo(s) to "${bulkMoveTarget}".`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Move failed.');
    }
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;
    try {
      await apiCall('/api/admin/photos/bulk-delete', {
        method: 'POST',
        body: JSON.stringify({ ids }),
      });
      await refreshAll();
      flash(`Deleted ${ids.length} photo(s).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Bulk delete failed.');
    }
  };

  const handleDeleteSingle = async (photo: PhotoItem) => {
    try {
      await apiCall(`/api/admin/photos/${photo.id}`, { method: 'DELETE' });
      await refreshAll();
      flash(`Deleted "${photo.title}".`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const openEditPhoto = (photo: PhotoItem) => {
    setEditingPhoto(photo);
    setEditPhotoTitle(photo.title);
    setEditPhotoCat(photo.category);
    setEditPhotoHero(photo.isHero === 1);
  };

  const handleSaveEditPhoto = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingPhoto) return;
    try {
      await apiCall(`/api/admin/photos/${editingPhoto.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: editPhotoTitle.trim(),
          category: editPhotoCat,
          url: editingPhoto.url,
          thumbUrl: editingPhoto.thumbUrl || '',
          isHero: editPhotoHero,
        }),
      });
      setEditingPhoto(null);
      await refreshAll();
      flash('Photo updated.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update photo.');
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Album / Category Manager */}
      <div className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-[#9E1B32]" />
              Albums / Categories ({categories.length})
            </h3>
            <p className="text-xs text-stone-600">
              Create albums like Pre-Wedding, Haldi, Engagement, or Client names. Click an album on the site to open all photos inside.
            </p>
          </div>
        </div>

        <form onSubmit={handleCreateCategory} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            placeholder="New album name (e.g. Haldi & Mehndi) *"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            required
            className="sm:col-span-4 px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
          />
          <input
            type="text"
            placeholder="Short description (optional)"
            value={newCatDesc}
            onChange={(e) => setNewCatDesc(e.target.value)}
            className="sm:col-span-6 px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
          />
          <button
            type="submit"
            className="sm:col-span-2 px-3 py-2 text-xs font-semibold bg-[#181515] hover:bg-[#9E1B32] text-white rounded-md cursor-pointer"
          >
            + Create Album
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {categories.map((cat) => (
            <div key={cat.id} className="p-3 bg-white border border-stone-200 rounded-md space-y-2">
              {editingCatId === cat.id ? (
                <form onSubmit={handleSaveCategoryEdit} className="space-y-2">
                  <input
                    type="text"
                    value={editCatName}
                    onChange={(e) => setEditCatName(e.target.value)}
                    required
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                  />
                  <input
                    type="text"
                    value={editCatDesc}
                    onChange={(e) => setEditCatDesc(e.target.value)}
                    placeholder="Description"
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="px-2.5 py-1 text-xs font-semibold bg-[#9E1B32] text-white rounded cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCatId(null)}
                      className="px-2.5 py-1 text-xs border border-stone-300 rounded cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#181515] truncate">{cat.name}</p>
                    <p className="text-xs text-stone-500 tabular-nums">
                      {cat.photoCount} {cat.photoCount === 1 ? 'photo' : 'photos'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setEditCatName(cat.name);
                        setEditCatDesc(cat.description);
                      }}
                      aria-label={`Edit album ${cat.name}`}
                      className="p-1.5 text-stone-500 hover:text-[#181515] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fallbackCat = categories.find((c) => c.id !== cat.id);
                        setDeletingCat(cat);
                        setDeleteCatMode(fallbackCat ? 'move' : 'delete');
                        setDeleteCatMoveTo(fallbackCat?.name || '');
                      }}
                      aria-label={`Delete album ${cat.name}`}
                      className="p-1.5 text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Confirm delete album box */}
        {deletingCat && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md space-y-3">
            <p className="text-sm font-semibold text-[#9E1B32]">
              Delete album &ldquo;{deletingCat.name}&rdquo; ({deletingCat.photoCount} photos inside)?
            </p>
            {deletingCat.photoCount > 0 && (
              <div className="space-y-2 text-xs text-stone-800">
                {categories.some((c) => c.id !== deletingCat.id) && (
                  <label className="flex flex-wrap items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="delCatMode"
                      checked={deleteCatMode === 'move'}
                      onChange={() => setDeleteCatMode('move')}
                    />
                    Move all photos to:
                    <select
                      value={deleteCatMoveTo}
                      onChange={(e) => setDeleteCatMoveTo(e.target.value)}
                      className="px-2 py-1 bg-white border border-stone-300 rounded"
                    >
                      {categories
                        .filter((c) => c.id !== deletingCat.id)
                        .map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                    </select>
                  </label>
                )}
                <label className="flex items-center gap-2 cursor-pointer text-[#9E1B32] font-medium">
                  <input
                    type="radio"
                    name="delCatMode"
                    checked={deleteCatMode === 'delete'}
                    onChange={() => setDeleteCatMode('delete')}
                  />
                  Permanently delete all {deletingCat.photoCount} photos inside this album
                </label>
              </div>
            )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmDeleteCategory}
                className="px-3.5 py-1.5 text-xs font-semibold bg-[#9E1B32] text-white rounded cursor-pointer"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setDeletingCat(null)}
                className="px-3.5 py-1.5 text-xs bg-white border border-stone-300 rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 2. Multi-Image Batch Uploader (Chunked Binary Upload for up to 300MB DSLR files) */}
      <div className="p-4 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#9E1B32]" />
              Bulk Upload Photos (Multiple at Once)
            </h3>
            <p className="text-xs text-stone-600">
              Select multiple DSLR photos at once (JPEG, PNG, WebP — up to 300 MB each). Files upload in 4 MB chunks and auto-optimize full uncropped + fast thumbnail copies.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowUrlForm((prev) => !prev)}
            className="text-xs font-medium text-[#9E1B32] underline underline-offset-4 cursor-pointer"
          >
            {showUrlForm ? 'Hide URL Form' : 'Or Add by Image URL'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-stone-700">
            Target Album:
            <select
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value)}
              disabled={uploading}
              className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name} ({c.photoCount})
                </option>
              ))}
            </select>
          </label>

          <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white border border-dashed border-[#9E1B32] text-[#9E1B32] hover:bg-red-50 rounded-md cursor-pointer">
            <ImagePlus className="w-4 h-4" />
            Select Multiple Photos
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              onChange={handleSelectFiles}
              disabled={uploading}
              className="sr-only"
            />
          </label>
        </div>

        {queue.length > 0 && (
          <div className="space-y-3 bg-white border border-stone-200 rounded-md p-3">
            <div className="flex items-center justify-between text-xs font-medium text-stone-700">
              <span>{queue.length} photo(s) queued for &ldquo;{uploadCategory}&rdquo;</span>
              {!uploading && (
                <button
                  type="button"
                  onClick={() => setQueue([])}
                  className="text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                >
                  Clear Queue
                </button>
              )}
            </div>

            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {queue.map((item) => (
                <div
                  key={item.localId}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 p-2 border border-stone-200 rounded bg-stone-50/70"
                >
                  <input
                    type="text"
                    value={item.title}
                    disabled={uploading}
                    onChange={(e) =>
                      setQueue((prev) =>
                        prev.map((q) => (q.localId === item.localId ? { ...q, title: e.target.value } : q))
                      )
                    }
                    placeholder="Photo title"
                    className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded"
                  />
                  <span className="text-[11px] text-stone-500 tabular-nums shrink-0">
                    {formatBytes(item.file.size)}
                  </span>
                  <label className="inline-flex items-center gap-1 text-[11px] text-stone-700 shrink-0 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isHero}
                      disabled={uploading}
                      onChange={(e) =>
                        setQueue((prev) =>
                          prev.map((q) => (q.localId === item.localId ? { ...q, isHero: e.target.checked } : q))
                        )
                      }
                    />
                    Hero
                  </label>
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => setQueue((prev) => prev.filter((q) => q.localId !== item.localId))}
                    aria-label={`Remove ${item.file.name}`}
                    className="p-1 text-stone-500 hover:text-[#9E1B32] cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {uploading && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-stone-700">
                  <span className="flex items-center gap-1.5 truncate">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9E1B32] shrink-0" />
                    <span className="truncate">{progressLabel}</span>
                  </span>
                  <span className="font-semibold tabular-nums shrink-0">{progressPct}%</span>
                </div>
                <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#9E1B32] transition-all duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleUploadQueue}
              disabled={uploading}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold bg-[#9E1B32] hover:bg-[#7A1426] disabled:opacity-60 text-white rounded-md cursor-pointer"
            >
              {uploading ? 'Uploading in Chunks...' : `Upload All ${queue.length} Photo(s) to "${uploadCategory}"`}
            </button>
          </div>
        )}

        {showUrlForm && (
          <form onSubmit={handleAddByUrl} className="pt-3 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Photo title *"
              value={urlTitle}
              onChange={(e) => setUrlTitle(e.target.value)}
              required
              className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
            />
            <select
              value={urlCategory}
              onChange={(e) => setUrlCategory(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Image URL (https://... or /assets/...) *"
              value={urlValue}
              onChange={(e) => setUrlValue(e.target.value)}
              required
              className="sm:col-span-2 px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
            />
            <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
              <input type="checkbox" checked={urlHero} onChange={(e) => setUrlHero(e.target.checked)} />
              Show in Hero Slider
            </label>
            <div className="sm:text-right">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-[#181515] text-white rounded-md cursor-pointer"
              >
                Add URL Photo
              </button>
            </div>
          </form>
        )}
      </div>

      {/* 3. Existing Photos Browser (Filter + Bulk Select + Full Uncropped Previews) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-lg font-semibold">
              Manage Photos <span className="text-sm font-normal text-stone-500 tabular-nums">({totalPhotos})</span>
            </h3>
            <select
              aria-label="Filter photos by album"
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-md"
            >
              <option value="All">All Albums</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name} ({c.photoCount})
                </option>
              ))}
            </select>
          </div>
          {photos.length > 0 && (
            <button
              type="button"
              onClick={handleSelectAllLoaded}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-stone-300 rounded-md hover:border-[#9E1B32] cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              {selectedIds.size === photos.length ? 'Unselect All' : `Select All (${photos.length})`}
            </button>
          )}
        </div>

        {/* Bulk Action Toolbar when 1+ photos are selected */}
        {selectedIds.size > 0 && (
          <div className="p-3 bg-[#181515] text-white rounded-lg flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold tabular-nums">{selectedIds.size} photo(s) selected</span>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={bulkMoveTarget}
                onChange={(e) => setBulkMoveTarget(e.target.value)}
                className="px-2.5 py-1.5 text-xs text-[#181515] bg-white rounded"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleBulkMove}
                className="px-3 py-1.5 text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white rounded cursor-pointer"
              >
                Move to Album
              </button>
              <button
                type="button"
                onClick={handleBulkDelete}
                className="px-3 py-1.5 text-xs font-semibold bg-[#9E1B32] hover:bg-[#7A1426] text-white rounded cursor-pointer"
              >
                Delete Selected
              </button>
            </div>
          </div>
        )}

        {/* Inline Edit Photo Box */}
        {editingPhoto && (
          <form onSubmit={handleSaveEditPhoto} className="p-4 bg-amber-50 border border-amber-200 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#181515]">Edit Photo Details</p>
              <button type="button" onClick={() => setEditingPhoto(null)} className="text-stone-500 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                value={editPhotoTitle}
                onChange={(e) => setEditPhotoTitle(e.target.value)}
                required
                className="sm:col-span-2 px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
              />
              <select
                value={editPhotoCat}
                onChange={(e) => setEditPhotoCat(e.target.value)}
                className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editPhotoHero}
                  onChange={(e) => setEditPhotoHero(e.target.checked)}
                />
                Show in Hero Slider
              </label>
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-semibold bg-[#9E1B32] text-white rounded cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}

        {loadingPhotos && photos.length === 0 ? (
          <div className="py-12 text-center text-stone-500 text-sm">
            <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-[#9E1B32]" />
            Loading photos...
          </div>
        ) : photos.length === 0 ? (
          <p className="text-sm text-stone-500 py-10 text-center border border-dashed border-stone-300 rounded-lg">
            No photos in this album yet. Select multiple photos above to upload!
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {photos.map((photo) => {
              const isSelected = selectedIds.has(photo.id);
              return (
                <div
                  key={photo.id}
                  className={`border rounded-lg overflow-hidden bg-white transition-colors ${
                    isSelected ? 'border-[#9E1B32] ring-2 ring-[#9E1B32]/20' : 'border-stone-200'
                  }`}
                >
                  <div className="relative h-32 bg-[#F2EFEA] flex items-center justify-center p-1.5">
                    <img
                      src={photo.thumbUrl || photo.url}
                      alt={photo.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded"
                    />
                    <input
                      type="checkbox"
                      aria-label={`Select photo ${photo.title}`}
                      checked={isSelected}
                      onChange={() => toggleSelect(photo.id)}
                      className="absolute top-2 left-2 w-4 h-4 accent-[#9E1B32] cursor-pointer"
                    />
                  </div>
                  <div className="p-2.5 space-y-1.5">
                    <p className="text-xs font-medium text-[#181515] truncate" title={photo.title}>
                      {photo.title}
                    </p>
                    <p className="text-[11px] text-stone-500 truncate">
                      {photo.category}
                      {photo.isHero ? ' · Hero' : ''}
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-stone-100">
                      <button
                        type="button"
                        onClick={() => openEditPhoto(photo)}
                        title="Edit title / album"
                        aria-label={`Edit photo ${photo.title}`}
                        className="p-1 text-stone-500 hover:text-[#181515] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSetAlbumCover(photo)}
                        title="Set as album cover"
                        aria-label={`Set ${photo.title} as album cover`}
                        className="p-1 text-stone-500 hover:text-amber-600 cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSingle(photo)}
                        title="Delete photo"
                        aria-label={`Delete photo ${photo.title}`}
                        className="p-1 text-stone-500 hover:text-[#9E1B32] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {hasMore && (
          <div className="text-center pt-2">
            <button
              type="button"
              disabled={loadingPhotos}
              onClick={() => fetchAdminPhotos(filterCat, photos.length, true)}
              className="px-5 py-2 text-xs font-semibold bg-white border border-stone-300 hover:border-[#9E1B32] rounded-md cursor-pointer tabular-nums"
            >
              {loadingPhotos ? 'Loading...' : `Load More Photos (${totalPhotos - photos.length} remaining)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
