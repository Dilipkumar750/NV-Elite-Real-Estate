import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  Edit,
  Eye,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../../services/api.js';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';
import {
  PROPERTY_LOCATIONS,
  PROPERTY_TYPES,
} from '../../data/realEstateData.js';
import { ImageUploader } from '../../components/ImageUploader.jsx';
import { resolveImgUrl } from '../../utils/imageUrl.js';

const INITIAL_FORM = {
  siteName: '',
  title: '',
  priceInLakhs: '',
  priceFormatted: '',
  location: PROPERTY_LOCATIONS[0] || 'ECR, Chennai',
  neighborhood: '',
  type: PROPERTY_TYPES[0] || 'DTCP Approved Plots',
  bedrooms: 0,
  bathrooms: 0,
  areaSqFt: 1200,
  status: 'For Sale',
  featured: false,
  dtcpApprovedYear: '2024',
  dtcpNumber: '',
  surveyNumber: '',
  availablePlots: '',
  shortDescription: '',
  fullDescription: '',
  highlights: '',
  image: '',
  images: '',
  listedOrder: 1,
};

export function AdminPropertiesPage() {
  const { token } = useAdminAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const loadProperties = async () => {
    setLoading(true);
    try {
      const data = await api.getProperties();
      setProperties(Array.isArray(data) ? data : []);
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const handleOpenAdd = () => {
    setFormData(INITIAL_FORM);
    setIsEditing(false);
    setCurrentId(null);
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleOpenEdit = (property) => {
    setFormData({
      siteName: property.siteName || '',
      title: property.title || '',
      priceInLakhs: property.priceInLakhs || '',
      priceFormatted: property.priceFormatted || '',
      location: property.location || PROPERTY_LOCATIONS[0],
      neighborhood: property.neighborhood || '',
      type: property.type || PROPERTY_TYPES[0],
      bedrooms: property.bedrooms || 0,
      bathrooms: property.bathrooms || 0,
      areaSqFt: property.areaSqFt || 1200,
      status: property.status || 'For Sale',
      featured: Boolean(property.featured),
      dtcpApprovedYear: property.dtcpApprovedYear || '',
      dtcpNumber: property.dtcpNumber || '',
      surveyNumber: property.surveyNumber || '',
      availablePlots: property.availablePlots || '',
      shortDescription: property.shortDescription || '',
      fullDescription: property.fullDescription || '',
      highlights: Array.isArray(property.highlights) ? property.highlights.join('\n') : (property.highlights || ''),
      image: property.image || '',
      images: Array.isArray(property.images) ? property.images.join('\n') : (property.images || ''),
      listedOrder: property.listedOrder || 1,
    });
    setIsEditing(true);
    setCurrentId(property._id || property.id);
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const priceVal = parseFloat(formData.priceInLakhs) || 1;
    const formattedPrice =
      formData.priceFormatted?.trim() || `₹${(priceVal * 100000).toLocaleString('en-IN')}`;

    const payload = {
      ...formData,
      title:
        formData.title?.trim() ||
        `${formData.type || 'Property'} · ${formData.siteName || formData.location || 'Listing'}`,
      siteName: formData.siteName?.trim() || formData.title?.trim() || 'NV Elite Project',
      priceInLakhs: priceVal,
      priceFormatted: formattedPrice,
      location: formData.location || PROPERTY_LOCATIONS[0],
      type: formData.type || PROPERTY_TYPES[0],
      areaSqFt: parseInt(formData.areaSqFt, 10) || 1200,
      image: formData.image || '/images/tn_gated_community_plots_1794897580657.jpg',
      bedrooms: parseInt(formData.bedrooms, 10) || 0,
      bathrooms: parseInt(formData.bathrooms, 10) || 0,
      listedOrder: parseInt(formData.listedOrder, 10) || 1,
      highlights: Array.isArray(formData.highlights)
        ? formData.highlights
        : typeof formData.highlights === 'string'
        ? formData.highlights.split('\n').map((s) => s.trim()).filter(Boolean)
        : [],
      images: Array.isArray(formData.images)
        ? formData.images
        : typeof formData.images === 'string'
        ? formData.images.split('\n').map((s) => s.trim()).filter(Boolean)
        : [],
    };

    try {
      if (isEditing) {
        await api.updateProperty(currentId, payload, token);
        setSuccessMsg('Property successfully updated!');
      } else {
        await api.createProperty(payload, token);
        setSuccessMsg('New property created successfully!');
      }
      setModalOpen(false);
      loadProperties();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Operation failed. Check backend connection.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property listing?')) return;
    try {
      await api.deleteProperty(id, token);
      setSuccessMsg('Property deleted successfully.');
      loadProperties();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Delete ALL properties from the database? This cannot be undone.')) return;
    try {
      await api.clearProperties(token);
      setSuccessMsg('All properties cleared successfully.');
      loadProperties();
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      alert(`Clear failed: ${err.message}`);
    }
  };

  const filteredProperties = properties.filter((p) => {
    const q = searchTerm.toLowerCase();
    return (
      p.title?.toLowerCase().includes(q) ||
      p.siteName?.toLowerCase().includes(q) ||
      p.location?.toLowerCase().includes(q) ||
      p.type?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0B2347]">Properties Management</h2>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, and toggle featured status for all property listings
          </p>
        </div>

        <div className="flex items-center gap-2">
          {properties.length > 0 && (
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
            <span>Add New Property</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center gap-2">
          <Check className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by title, site name, location, or type..."
          className="w-full text-sm outline-hidden placeholder:text-slate-400"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="text-xs font-semibold text-slate-400 hover:text-slate-600"
          >
            Clear
          </button>
        )}
      </div>

      {/* Properties Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Property</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Featured</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                    No properties match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredProperties.map((prop) => {
                  const itemId = prop._id || prop.id;
                  return (
                    <tr key={itemId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img
                          src={resolveImgUrl(prop.image, '/images/tn_gated_community_plots_1794897580657.jpg')}
                          alt={prop.title}
                          className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/images/tn_gated_community_plots_1794897580657.jpg';
                          }}
                        />
                        <div className="min-w-0 max-w-xs">
                          <div className="font-bold text-[#0B2347] truncate text-sm">{prop.title}</div>
                          <div className="text-xs text-slate-400 truncate">{prop.siteName}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">{prop.location}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg font-medium">
                          {prop.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-[#A8761E]">{prop.priceFormatted}</td>
                      <td className="px-6 py-4">
                        {prop.featured ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            Featured
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">Standard</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(prop)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0B2347] hover:bg-slate-100 transition-colors"
                            title="Edit Property"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(itemId)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete Property"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Property Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-8">
            <div className="p-6 bg-[#0B2347] text-white flex items-center justify-between shrink-0">
              <h3 className="font-extrabold text-lg">
                {isEditing ? 'Edit Property Listing' : 'Add New Property Listing'}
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Site / Layout Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.siteName}
                    onChange={(e) => {
                      const newSite = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        siteName: newSite,
                        title:
                          !prev.title || prev.title.startsWith(prev.type || 'DTCP Approved Plot')
                            ? `${prev.type || 'DTCP Approved Plot'} · ${newSite}`
                            : prev.title,
                      }));
                    }}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. Sri Murugan Avenue — Phase II"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Property Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. DTCP Approved Plot · Sri Murugan Avenue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Location *</label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  >
                    {PROPERTY_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Neighborhood</label>
                  <input
                    type="text"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. Oragadam Corridor"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Property Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  >
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                  <input
                    type="text"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. New Listing, For Sale, Under Offer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price in Lakhs (Number) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.priceInLakhs}
                    onChange={(e) => setFormData({ ...formData, priceInLakhs: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. 3.8"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Formatted Price Display *</label>
                  <input
                    type="text"
                    required
                    value={formData.priceFormatted}
                    onChange={(e) => setFormData({ ...formData, priceFormatted: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="e.g. ₹3,80,000"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Area in Sq. Ft. *</label>
                  <input
                    type="number"
                    required
                    value={formData.areaSqFt}
                    onChange={(e) => setFormData({ ...formData, areaSqFt: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="1200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">DTCP Approval Year</label>
                  <input
                    type="text"
                    value={formData.dtcpApprovedYear}
                    onChange={(e) => setFormData({ ...formData, dtcpApprovedYear: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="2024"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">DTCP Number</label>
                  <input
                    type="text"
                    value={formData.dtcpNumber}
                    onChange={(e) => setFormData({ ...formData, dtcpNumber: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="DTCP/TN/2024/0412"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Survey Number</label>
                  <input
                    type="text"
                    value={formData.surveyNumber}
                    onChange={(e) => setFormData({ ...formData, surveyNumber: e.target.value })}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                    placeholder="S.F. No. 112/4A, 4B"
                  />
                </div>
              </div>

              {/* Primary Image Upload with Multer Drag & Drop */}
              <ImageUploader
                label="Primary Property Image (Multer Drag & Drop)"
                value={formData.image}
                onChange={(url) => setFormData((prev) => ({ ...prev, image: url }))}
                helperText="Upload or drag image from your device"
              />

              {/* Additional Property Images (Multer Multiple Drag & Drop) */}
              <ImageUploader
                label="Additional Gallery Images (Multiple Photos)"
                multiple={true}
                values={
                  Array.isArray(formData.images)
                    ? formData.images
                    : typeof formData.images === 'string' && formData.images
                    ? formData.images.split('\n').filter(Boolean)
                    : []
                }
                onMultipleChange={(urls) => setFormData((prev) => ({ ...prev, images: urls }))}
                helperText="Drag multiple property photos here"
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder="Brief summary..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Description</label>
                <textarea
                  rows={3}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder="Detailed property specifications, legal clearance details, nearby landmarks..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Highlights (One per line)
                </label>
                <textarea
                  rows={3}
                  value={formData.highlights}
                  onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                  className="w-full text-sm border border-slate-200 rounded-xl px-3.5 py-2.5 outline-hidden focus:border-[#0B2347]"
                  placeholder="DTCP Approved Year: 2024&#10;Sweet groundwater at 35 ft"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="featured-toggle"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 text-[#0B2347] rounded-sm focus:ring-[#0B2347]"
                />
                <label htmlFor="featured-toggle" className="text-sm font-semibold text-slate-800">
                  Feature on Homepage (Featured Properties Section)
                </label>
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
                  {isEditing ? 'Save Changes' : 'Create Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
