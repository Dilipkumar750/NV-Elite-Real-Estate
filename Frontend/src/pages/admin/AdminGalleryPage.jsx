import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Edit,
  GalleryHorizontal,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../../services/api.js';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import { ImageUploader } from '../../components/ImageUploader.jsx';
import { resolveImgUrl } from '../../utils/imageUrl.js';

const CATEGORIES = [
  'DTCP Approved Plots',
  'Agriculture Lands',
  'Farm House Property',
  'Resorts',
  'House - Ready to Move',
  'House - Under Construction',
  'Apartments',
  'Villas',
  'Plots',
  'Commercial Spaces',
  'Sold Properties',
];

const INITIAL_FORM = {
  title: '',
  category: 'DTCP Approved Plots',
  location: 'கிணத்துக்கடவு (Kinathukadavu)',
  statusLabel: 'For Sale',
  specs: 'DTCP Approved Plots · Sweet Groundwater',
  image: '',
  caption: '',
  order: 1,
};

export function AdminGalleryPage() {
  const { token } = useAdminAuth();
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadGallery = async () => {
    setLoading(true);
    try {
      const data = await api.getGalleryItems();
      setGallery(Array.isArray(data) ? data : []);
    } catch {
      setGallery([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleOpenAdd = () => {
    setFormData(INITIAL_FORM);
    setIsEditing(false);
    setCurrentId(null);
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setFormData({
      title: item.title || '',
      category: item.category || 'Villas',
      location: item.location || '',
      statusLabel: item.statusLabel || 'For Sale',
      specs: item.specs || '',
      image: item.image || '',
      caption: item.caption || '',
      order: item.order || 1,
    });
    setIsEditing(true);
    setCurrentId(item._id || item.id);
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const payload = {
      ...formData,
      title: formData.title?.trim() || `${formData.category || 'Plots'} · ${formData.location || 'Showcase'}`,
      category: formData.category || 'Plots',
      location: formData.location || 'Coimbatore, Tamil Nadu',
      statusLabel: formData.statusLabel || 'For Sale',
      image: formData.image || '/images/tn_ecr_coastal_villa_1794897579491.jpg',
      order: parseInt(formData.order, 10) || 1,
    };

    try {
      if (isEditing) {
        await api.updateGalleryItem(currentId, payload, token);
        setSuccessMsg('Gallery item updated successfully!');
      } else {
        await api.createGalleryItem(payload, token);
        setSuccessMsg('New gallery item created successfully!');
      }
      setModalOpen(false);
      loadGallery();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Operation failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this gallery item?')) return;
    try {
      await api.deleteGalleryItem(id, token);
      setSuccessMsg('Gallery item deleted successfully.');
      loadGallery();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to delete ALL gallery showcases from the database? This cannot be undone.')) return;
    try {
      await api.clearGalleryItems(token);
      setSuccessMsg('All gallery items cleared successfully.');
      loadGallery();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert(`Clear failed: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B2347]">Property Gallery Showcase</h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage high-resolution showcase cards and completed transaction highlights
          </p>
        </div>

        <div className="flex items-center gap-3">
          {gallery.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-200 transition-colors"
              title="Delete all gallery showcases"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
              <span>Clear All</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2347] hover:bg-[#133A73] text-white text-sm font-bold rounded-xl shadow-md transition-colors"
          >
            <Plus className="w-4 h-4 text-[#DEB152]" />
            <span>Add Gallery Showcase</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center gap-2">
          <Check className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Gallery Cards Grid or Empty State */}
      {gallery.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FBF4E4] text-[#A8761E] flex items-center justify-center mx-auto">
            <GalleryHorizontal className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0B2347]">No Gallery Showcases Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Add your real property photos and details below to display them on the live website.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B2347] hover:bg-[#133A73] text-white text-xs font-bold rounded-xl shadow-md transition-colors"
          >
            <Plus className="w-4 h-4 text-[#DEB152]" />
            <span>Add Your First Gallery Showcase</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item) => {
            const itemId = item._id || item.id;
            return (
              <div
                key={itemId}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={resolveImgUrl(item.image, '/images/tn_ecr_coastal_villa_1794897579491.jpg')}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/tn_ecr_coastal_villa_1794897579491.jpg';
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-[#0B2347]/90 text-[#DEB152] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-xs">
                      {item.category}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 text-slate-800 text-[10px] font-bold px-2 py-1 rounded-md shadow-xs">
                      {item.statusLabel}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h4 className="font-bold text-base text-[#0B2347] leading-tight">{item.title}</h4>
                    <p className="text-xs text-slate-500 font-medium">{item.location} · {item.specs}</p>
                    {item.caption && (
                      <p className="text-xs text-slate-600 line-clamp-2">{item.caption}</p>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="p-2 rounded-lg text-slate-400 hover:text-[#0B2347] hover:bg-slate-100 transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(itemId)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Gallery Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-8">
            <div className="p-6 bg-[#0B2347] text-white flex items-center justify-between shrink-0">
              <h3 className="font-extrabold text-lg">
                {isEditing ? 'Edit Gallery Showcase' : 'Add New Gallery Showcase'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder="e.g. ECR Sea-Breeze Coastal Villa"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status Label</label>
                  <input
                    type="text"
                    value={formData.statusLabel}
                    onChange={(e) => setFormData({ ...formData, statusLabel: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. For Sale, Sold, Under Contract"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. ECR, Chennai"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Specifications</label>
                  <input
                    type="text"
                    value={formData.specs}
                    onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. 4 Beds · 4 Baths · 3,850 sq. ft."
                  />
                </div>
              </div>

              <ImageUploader
                label="Showcase Image (Multer Drag & Drop)"
                value={formData.image}
                onChange={(url) => setFormData((prev) => ({ ...prev, image: url }))}
                helperText="Upload or drag gallery showcase picture"
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Caption / Description</label>
                <textarea
                  rows={2}
                  value={formData.caption}
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder="A short description of this architectural feature..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold text-white bg-[#0B2347] hover:bg-[#133A73] rounded-xl shadow-md transition-colors"
                >
                  {isEditing ? 'Save Changes' : 'Create Showcase'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
