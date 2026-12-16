import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Edit,
  MessageSquare,
  Plus,
  Quote,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../../services/api.js';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import { ImageUploader } from '../../components/ImageUploader.jsx';
import { resolveImgUrl } from '../../utils/imageUrl.js';

const INITIAL_FORM = {
  heading: '',
  quote: '',
  clientName: '',
  clientRole: 'Home Buyer',
  neighborhood: 'Adyar, Chennai',
  transactionType: '3BHK Apartment Purchase',
  image: '',
  clientPhoto: '',
  isActive: true,
  order: 1,
};

export function AdminTestimonialsPage() {
  const { token } = useAdminAuth();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const data = await api.getTestimonials();
      setTestimonials(Array.isArray(data) ? data : []);
    } catch {
      setTestimonials([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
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
      heading: item.heading || '',
      quote: item.quote || '',
      clientName: item.clientName || '',
      clientRole: item.clientRole || '',
      neighborhood: item.neighborhood || '',
      transactionType: item.transactionType || '',
      image: item.image || '',
      clientPhoto: item.clientPhoto || '',
      isActive: item.isActive !== false,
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
      heading: formData.heading?.trim() || `${formData.clientName || 'Client'}'s Review`,
      quote: formData.quote?.trim() || 'Clear title and excellent site visit support.',
      clientName: formData.clientName?.trim() || 'Verified Client',
      clientRole: formData.clientRole?.trim() || 'Home Buyer',
      neighborhood: formData.neighborhood?.trim() || 'Coimbatore',
      transactionType: formData.transactionType?.trim() || 'Plot Purchase',
      image: formData.image || '/images/tn_coimbatore_apartment_1794897580466.jpg',
      clientPhoto: formData.clientPhoto || '/images/client_executive_portrait_1794978948151.jpg',
      order: parseInt(formData.order, 10) || 1,
    };

    try {
      if (isEditing) {
        await api.updateTestimonial(currentId, payload, token);
        setSuccessMsg('Testimonial updated successfully!');
      } else {
        await api.createTestimonial(payload, token);
        setSuccessMsg('New testimonial created successfully!');
      }
      setModalOpen(false);
      loadTestimonials();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Operation failed.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client story?')) return;
    try {
      await api.deleteTestimonial(id, token);
      setSuccessMsg('Testimonial deleted successfully.');
      loadTestimonials();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Delete ALL testimonials from the database? This cannot be undone.')) return;
    try {
      await api.clearTestimonials(token);
      setSuccessMsg('All testimonials cleared successfully.');
      loadTestimonials();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert('Clear failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B2347]">Client Stories & Testimonials</h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage the scrolling client reviews displayed on the Homepage and Gallery
          </p>
        </div>

        <div className="flex items-center gap-2">
          {testimonials.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-xl shadow-md transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2347] hover:bg-[#133A73] text-white text-sm font-bold rounded-xl shadow-md transition-colors"
          >
            <Plus className="w-4 h-4 text-[#DEB152]" />
            <span>Add Testimonial</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center gap-2">
          <Check className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Testimonials List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item) => {
          const itemId = item._id || item.id;
          return (
            <div
              key={itemId}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-[#FBF4E4] text-[#A8761E] flex items-center justify-center">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B2347] hover:bg-slate-100 transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(itemId)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-[#0B2347] leading-snug">{item.heading}</h4>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 italic">"{item.quote}"</p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={resolveImgUrl(item.clientPhoto, '/images/client_executive_portrait_1794978948151.jpg')}
                  alt={item.clientName}
                  className="w-10 h-10 rounded-full object-cover bg-slate-100 shrink-0 ring-2 ring-[#DEB152]/30"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/client_executive_portrait_1794978948151.jpg';
                  }}
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0B2347] truncate">{item.clientName}</p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {item.clientRole} · {item.neighborhood}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Testimonial Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-8">
            <div className="p-6 bg-[#0B2347] text-white flex items-center justify-between shrink-0">
              <h3 className="font-extrabold text-lg">
                {isEditing ? 'Edit Client Story' : 'Add New Client Story'}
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
                <label className="block text-xs font-bold text-slate-700 mb-1">Headline / Quote Title *</label>
                <input
                  type="text"
                  required
                  value={formData.heading}
                  onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder='e.g. "Clear Title Verification Before We Paid"'
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Client Quote *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder="What the client experienced..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. Karthikeyan S."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Client Role / Category</label>
                  <input
                    type="text"
                    value={formData.clientRole}
                    onChange={(e) => setFormData({ ...formData, clientRole: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. Home Buyer, NRI Seller"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Neighborhood / City</label>
                  <input
                    type="text"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. Adyar, Chennai"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Transaction Type</label>
                  <input
                    type="text"
                    value={formData.transactionType}
                    onChange={(e) => setFormData({ ...formData, transactionType: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. 3BHK Apartment Purchase"
                  />
                </div>
              </div>

              <ImageUploader
                label="Property / Handover Photo (Multer Drag & Drop)"
                value={formData.image}
                onChange={(url) => setFormData((prev) => ({ ...prev, image: url }))}
                helperText="Upload or drag property picture"
              />

              <ImageUploader
                label="Client Portrait Photo (Multer Drag & Drop)"
                value={formData.clientPhoto}
                onChange={(url) => setFormData((prev) => ({ ...prev, clientPhoto: url }))}
                helperText="Upload or drag client portrait"
              />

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
                  {isEditing ? 'Save Changes' : 'Create Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
