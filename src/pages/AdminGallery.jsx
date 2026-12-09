import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  LogOut,
  Pencil,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { servicesData } from '../data/services';

const adminCategories = servicesData.map((s) => s.title);

/**
 * Optimises an uploaded image file client-side into WebP using canvas.
 */
async function createOptimisedVariant(file, maxWidth, quality) {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
    const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
    const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise((resolve) =>
      canvas.toBlob((out) => resolve(out), 'image/webp', quality)
    );
    if (!blob) return file;
    const baseName = file.name.replace(/\.[^.]+$/, '');
    return new File([blob], `${baseName}.webp`, { type: 'image/webp' });
  } finally {
    bitmap.close();
  }
}

export function AdminGallery() {
  const [authState, setAuthState] = useState({
    checking: true,
    authenticated: false,
    username: '',
  });
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('gallery'); // gallery | quotes
  const [items, setItems] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [bannerMsg, setBannerMsg] = useState({ type: '', text: '' });

  // Upload state
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadMeta, setUploadMeta] = useState({
    title: '',
    category: adminCategories[0] || 'Corporate Events',
    description: '',
    published: true,
  });
  const [uploading, setUploading] = useState(false);

  // Edit & delete state
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    title: '',
    category: '',
    description: '',
    published: true,
  });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const loadAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [galRes, quoteRes] = await Promise.all([
        fetch('/api/admin/gallery'),
        fetch('/api/admin/quotes'),
      ]);
      if (galRes.status === 401 || quoteRes.status === 401) {
        setAuthState({ checking: false, authenticated: false, username: '' });
        return;
      }
      const galData = await galRes.json();
      const quoteData = await quoteRes.json();
      setItems(Array.isArray(galData.items) ? galData.items : []);
      setQuotes(Array.isArray(quoteData.items) ? quoteData.items : []);
    } catch {
      setBannerMsg({ type: 'error', text: 'Failed to load admin records from backend server.' });
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'Admin Gallery Manager — SHETTIYAR GROUP';
    let mounted = true;

    async function checkSession() {
      try {
        const res = await fetch('/api/admin/me');
        if (!mounted) return;
        if (res.ok) {
          const data = await res.json();
          setAuthState({
            checking: false,
            authenticated: true,
            username: data.user?.username || 'admin',
          });
          loadAdminData();
        } else {
          setAuthState({ checking: false, authenticated: false, username: '' });
        }
      } catch {
        if (mounted) {
          setAuthState({ checking: false, authenticated: false, username: '' });
          setLoginError('Backend server unreachable. Start the Node server on port 4000.');
        }
      }
    }

    checkSession();
    return () => {
      mounted = false;
    };
  }, [loadAdminData]);

  useEffect(() => {
    return () => {
      selectedFiles.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    };
  }, [selectedFiles]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || 'Authentication failed.');
        return;
      }
      setAuthState({
        checking: false,
        authenticated: true,
        username: data.user?.username || loginForm.username,
      });
      setLoginForm({ username: '', password: '' });
      loadAdminData();
    } catch {
      setLoginError('Unable to reach authentication server.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthState({ checking: false, authenticated: false, username: '' });
    setItems([]);
    setQuotes([]);
  };

  const handleFileSelection = (e) => {
    const chosen = Array.from(e.target.files || []);
    if (chosen.length === 0) return;

    const valid = chosen
      .filter((f) => /^image\/(jpeg|jpg|png|webp|avif)$/i.test(f.type))
      .map((file) => ({
        id: `${file.name}-${file.size}-${Math.random()}`,
        file,
        previewUrl: URL.createObjectURL(file),
      }));

    if (valid.length < chosen.length) {
      setBannerMsg({
        type: 'error',
        text: 'Some files were skipped. Only JPEG, PNG, WebP, and AVIF images are allowed.',
      });
    }
    setSelectedFiles((prev) => [...prev, ...valid]);
    e.target.value = '';
  };

  const removeQueuedFile = (id) => {
    setSelectedFiles((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setBannerMsg({ type: '', text: '' });

    if (selectedFiles.length === 0) {
      setBannerMsg({ type: 'error', text: 'Select at least one photograph to upload.' });
      return;
    }
    if (!uploadMeta.title.trim() || uploadMeta.title.trim().length < 2) {
      setBannerMsg({ type: 'error', text: 'Enter an event title (at least 2 characters).' });
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('title', uploadMeta.title.trim());
      fd.append('category', uploadMeta.category);
      fd.append('description', uploadMeta.description.trim());
      fd.append('published', String(uploadMeta.published));

      for (const entry of selectedFiles) {
        const [optFull, optThumb] = await Promise.all([
          createOptimisedVariant(entry.file, 1600, 0.86),
          createOptimisedVariant(entry.file, 720, 0.8),
        ]);
        fd.append('images', optFull);
        fd.append('thumbnails', optThumb);
      }

      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: 'error', text: data.error || 'Upload failed.' });
        return;
      }

      selectedFiles.forEach((f) => URL.revokeObjectURL(f.previewUrl));
      setSelectedFiles([]);
      setUploadMeta((prev) => ({ ...prev, title: '', description: '' }));
      setItems((prev) => [...(data.items || []), ...prev]);
      setBannerMsg({
        type: 'success',
        text: `Uploaded ${data.items?.length || 1} photograph(s) to persistent storage.`,
      });
    } catch {
      setBannerMsg({ type: 'error', text: 'Upload error occurred. Please retry.' });
    } finally {
      setUploading(false);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditDraft({
      title: item.title,
      category: item.category,
      description: item.description || item.caption || '',
      published: item.published,
    });
  };

  const saveEdit = async (id) => {
    setBannerMsg({ type: '', text: '' });
    try {
      const res = await fetch(`/api/admin/gallery/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editDraft),
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerMsg({ type: 'error', text: data.error || 'Update failed.' });
        return;
      }
      setItems((prev) => prev.map((it) => (it.id === id ? data.item : it)));
      setEditingId(null);
      setBannerMsg({ type: 'success', text: 'Gallery item updated.' });
    } catch {
      setBannerMsg({ type: 'error', text: 'Unable to update item.' });
    }
  };

  const togglePublish = async (item) => {
    try {
      const res = await fetch(`/api/admin/gallery/${encodeURIComponent(item.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !item.published }),
      });
      const data = await res.json();
      if (res.ok && data.item) {
        setItems((prev) => prev.map((it) => (it.id === item.id ? data.item : it)));
      }
    } catch {
      setBannerMsg({ type: 'error', text: 'Failed to update publish status.' });
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/admin/gallery/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        setBannerMsg({ type: 'error', text: 'Delete failed.' });
        return;
      }
      setItems((prev) => prev.filter((it) => it.id !== id));
      setConfirmDeleteId(null);
      setBannerMsg({ type: 'success', text: 'Photograph deleted permanently.' });
    } catch {
      setBannerMsg({ type: 'error', text: 'Unable to delete photograph.' });
    }
  };

  if (authState.checking) {
    return (
      <main className="admin-shell">
        <div className="admin-auth-card">
          <span className="eyebrow">Private Access</span>
          <p style={{ color: 'var(--text-light-muted)' }}>Verifying session...</p>
        </div>
      </main>
    );
  }

  if (!authState.authenticated) {
    return (
      <main className="admin-shell">
        <div className="admin-auth-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.5rem' }}>
            <BrandMark size={40} />
            <div>
              <div className="navbar__logo">SHETTIYAR GROUP</div>
              <div className="navbar__sub">PRIVATE GALLERY ADMIN</div>
            </div>
          </div>

          <div className="eyebrow">
            <Lock size={14} aria-hidden="true" />
            Protected Access
          </div>
          <h1 className="section-title" style={{ fontSize: '2rem', color: 'var(--color-white)', marginBottom: '0.6rem' }}>
            Admin Sign In
          </h1>
          <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Sign in with authorised administrator credentials to manage event photographs.
          </p>

          {loginError && (
            <div className="form-alert-error" role="alert">
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1.1rem' }}>
            <div className="form-field">
              <label className="form-label" htmlFor="admin-username" style={{ color: 'var(--color-ivory)' }}>
                Username
              </label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                className="form-input"
                value={loginForm.username}
                onChange={(e) => setLoginForm((p) => ({ ...p, username: e.target.value }))}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="admin-password" style={{ color: 'var(--color-ivory)' }}>
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="form-input"
                value={loginForm.password}
                onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn btn--gold" disabled={loggingIn}>
              {loggingIn ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-gold)' }}>
            <a href="/" className="service-band__link">
              Return to Public Website
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <div className="container admin-topbar__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <BrandMark size={34} />
            <div>
              <div className="navbar__logo">SHETTIYAR GROUP</div>
              <div className="navbar__sub">GALLERY ADMIN · {authState.username}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="/#gallery" className="btn btn--outline-gold btn--sm">
              View Public Gallery
            </a>
            <button type="button" className="btn btn--dark btn--sm" onClick={handleLogout}>
              <LogOut size={14} aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="container" style={{ paddingBlock: '2.5rem' }}>
        <div className="filter-bar" style={{ marginBottom: '2rem' }}>
          <button
            type="button"
            className={`filter-pill ${activeTab === 'gallery' ? 'filter-pill--active' : ''}`}
            onClick={() => setActiveTab('gallery')}
          >
            Gallery Manager ({items.length})
          </button>
          <button
            type="button"
            className={`filter-pill ${activeTab === 'quotes' ? 'filter-pill--active' : ''}`}
            onClick={() => setActiveTab('quotes')}
          >
            Quotation Requests ({quotes.length})
          </button>
        </div>

        {bannerMsg.text && (
          <div
            role="status"
            className={bannerMsg.type === 'error' ? 'form-alert-error' : 'demo-banner'}
            style={{ marginBottom: '1.75rem' }}
          >
            <span>{bannerMsg.text}</span>
            <button
              type="button"
              className="floating-wa__close"
              aria-label="Dismiss notification"
              onClick={() => setBannerMsg({ type: '', text: '' })}
            >
              <X size={16} />
            </button>
          </div>
        )}

        {activeTab === 'gallery' ? (
          <div className="admin-layout">
            {/* Upload Panel */}
            <section className="admin-panel" aria-label="Upload New Event Photographs">
              <span className="eyebrow">Upload Photographs</span>
              <h2 className="section-title" style={{ fontSize: '1.85rem', color: 'var(--color-white)', marginBottom: '1rem' }}>
                Add to Event Gallery
              </h2>

              <form onSubmit={handleUploadSubmit} style={{ display: 'grid', gap: '1.1rem' }}>
                <div className="form-field">
                  <label className="form-label" htmlFor="upload-files" style={{ color: 'var(--color-ivory)' }}>
                    Select Photographs (Multiple Supported)
                  </label>
                  <label className="admin-dropzone" htmlFor="upload-files">
                    <ImagePlus size={24} style={{ color: 'var(--color-gold-champagne)' }} />
                    <span>Choose JPEG, PNG, WebP, or AVIF images (auto-optimised to WebP)</span>
                    <input
                      id="upload-files"
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleFileSelection}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>

                {selectedFiles.length > 0 && (
                  <div className="admin-preview-grid">
                    {selectedFiles.map((f) => (
                      <div key={f.id} className="admin-preview-item">
                        <img src={f.previewUrl} alt={f.file.name} />
                        <button
                          type="button"
                          className="admin-preview-remove"
                          aria-label={`Remove ${f.file.name}`}
                          onClick={() => removeQueuedFile(f.id)}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="form-field">
                  <label className="form-label" htmlFor="upload-category" style={{ color: 'var(--color-ivory)' }}>
                    Event Category
                  </label>
                  <select
                    id="upload-category"
                    className="form-input"
                    value={uploadMeta.category}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, category: e.target.value }))}
                  >
                    {adminCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="upload-title" style={{ color: 'var(--color-ivory)' }}>
                    Event Title
                  </label>
                  <input
                    id="upload-title"
                    type="text"
                    className="form-input"
                    placeholder="e.g., Annual Corporate Gala Lighting Setup"
                    value={uploadMeta.title}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, title: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="upload-desc" style={{ color: 'var(--color-ivory)' }}>
                    Event Description
                  </label>
                  <textarea
                    id="upload-desc"
                    rows={3}
                    className="form-input"
                    placeholder="Brief description of the event setup or staging..."
                    value={uploadMeta.description}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, description: e.target.value }))}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={uploadMeta.published}
                    onChange={(e) => setUploadMeta((p) => ({ ...p, published: e.target.checked }))}
                  />
                  <span>Publish immediately to public Gallery</span>
                </label>

                <button type="submit" className="btn btn--gold" disabled={uploading}>
                  <Upload size={16} aria-hidden="true" />
                  {uploading
                    ? 'Optimising & Uploading...'
                    : uploadMeta.published
                      ? 'Publish Photographs'
                      : 'Save as Draft'}
                </button>
              </form>
            </section>

            {/* Existing Gallery Items */}
            <section className="admin-panel" aria-label="Manage Existing Gallery Items">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <span className="eyebrow">Manage Library</span>
                  <h2 className="section-title" style={{ fontSize: '1.85rem', color: 'var(--color-white)' }}>
                    Existing Photographs
                  </h2>
                </div>
                {loadingData && <span className="demo-pill">Refreshing...</span>}
              </div>

              <div className="admin-items-list">
                {items.map((item) => {
                  const isEditing = editingId === item.id;
                  const isConfirmDelete = confirmDeleteId === item.id;

                  return (
                    <article key={item.id} className="admin-item-card">
                      <img
                        src={item.thumbnailUrl || item.imageUrl}
                        alt={item.title}
                        className="admin-item-thumb"
                        loading="lazy"
                      />

                      <div style={{ flex: 1, minWidth: 0 }}>
                        {isEditing ? (
                          <div style={{ display: 'grid', gap: '0.65rem' }}>
                            <input
                              type="text"
                              className="form-input"
                              aria-label="Edit event title"
                              value={editDraft.title}
                              onChange={(e) =>
                                setEditDraft((p) => ({ ...p, title: e.target.value }))
                              }
                            />
                            <select
                              className="form-input"
                              aria-label="Edit event category"
                              value={editDraft.category}
                              onChange={(e) =>
                                setEditDraft((p) => ({ ...p, category: e.target.value }))
                              }
                            >
                              {adminCategories.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                            <textarea
                              rows={2}
                              className="form-input"
                              aria-label="Edit event description"
                              value={editDraft.description}
                              onChange={(e) =>
                                setEditDraft((p) => ({ ...p, description: e.target.value }))
                              }
                            />
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="btn btn--gold btn--sm"
                                onClick={() => saveEdit(item.id)}
                              >
                                <CheckCircle2 size={14} />
                                Save Changes
                              </button>
                              <button
                                type="button"
                                className="btn btn--outline-gold btn--sm"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                              <span className="event-card__badge">{item.category}</span>
                              <span className="event-card__sample-tag">
                                {item.published ? 'Published' : 'Draft'}
                              </span>
                            </div>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--color-white)', marginBottom: '0.25rem' }}>
                              {item.title}
                            </h3>
                            <p style={{ fontSize: '0.86rem', color: 'var(--text-light-muted)', marginBottom: '0.75rem' }}>
                              {item.description || 'No description provided.'}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                              <button
                                type="button"
                                className="btn btn--outline-gold btn--sm"
                                onClick={() => togglePublish(item)}
                              >
                                {item.published ? <EyeOff size={14} /> : <Eye size={14} />}
                                {item.published ? 'Unpublish' : 'Publish'}
                              </button>
                              <button
                                type="button"
                                className="btn btn--outline-gold btn--sm"
                                onClick={() => startEdit(item)}
                              >
                                <Pencil size={14} />
                                Edit
                              </button>
                              {isConfirmDelete ? (
                                <>
                                  <button
                                    type="button"
                                    className="btn btn--gold btn--sm"
                                    onClick={() => handleDelete(item.id)}
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn--dark btn--sm"
                                    onClick={() => setConfirmDeleteId(null)}
                                  >
                                    Cancel
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  className="btn btn--dark btn--sm"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                >
                                  <Trash2 size={14} />
                                  Delete
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          <section className="admin-panel" aria-label="Submitted Quotation Enquiries">
            <span className="eyebrow">Client Enquiries</span>
            <h2 className="section-title" style={{ fontSize: '1.85rem', color: 'var(--color-white)', marginBottom: '1.25rem' }}>
              Submitted Event Quotations
            </h2>
            {quotes.length === 0 ? (
              <p style={{ color: 'var(--text-light-muted)' }}>No quotation enquiries submitted yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {quotes.map((q) => (
                  <article key={q.id} className="admin-item-card" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <strong style={{ color: 'var(--color-gold-champagne)' }}>
                        {q.client_name} {q.company_name ? `(${q.company_name})` : ''}
                      </strong>
                      <span className="event-card__badge">{q.event_type}</span>
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-light-muted)' }}>
                      {q.phone} · {q.email} · {q.event_location} · {q.event_date} · {q.guest_count} guests · {q.budget_range}
                    </div>
                    {q.requirements && <p style={{ fontSize: '0.9rem' }}>{q.requirements}</p>}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
