import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GalleryHorizontal,
  MessageSquare,
  Plus,
  Star,
} from 'lucide-react';
import { api } from '../../services/api.js';
import {
  GALLERY_ITEMS,
  PROPERTIES,
  TESTIMONIALS,
} from '../../data/realEstateData.js';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    properties: PROPERTIES.length,
    featured: PROPERTIES.filter((p) => p.featured).length,
    testimonials: TESTIMONIALS.length,
    gallery: 0,
  });

  const [recentProperties, setRecentProperties] = useState(PROPERTIES.slice(0, 5));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.getProperties(),
      api.getFeaturedProperties(),
      api.getTestimonials(),
      api.getGalleryItems(),
    ]).then(([propsRes, featRes, testRes, galRes]) => {
      const propList = propsRes.status === 'fulfilled' && Array.isArray(propsRes.value) ? propsRes.value : PROPERTIES;
      const featList = featRes.status === 'fulfilled' && Array.isArray(featRes.value) ? featRes.value : propList.filter(p => p.featured);
      const testList = testRes.status === 'fulfilled' && Array.isArray(testRes.value) ? testRes.value : TESTIMONIALS;
      const galList = galRes.status === 'fulfilled' && Array.isArray(galRes.value) ? galRes.value : [];

      setStats({
        properties: propList.length,
        featured: featList.length,
        testimonials: testList.length,
        gallery: galList.length,
      });

      setRecentProperties(propList.slice(0, 5));
      setLoading(false);
    });
  }, []);

  const statCards = [
    {
      label: 'Total Properties',
      value: stats.properties,
      icon: Building2,
      color: 'bg-blue-500/10 text-blue-600',
      link: '/admin/properties',
    },
    {
      label: 'Featured Listings',
      value: stats.featured,
      icon: Star,
      color: 'bg-amber-500/10 text-amber-600',
      link: '/admin/properties',
    },
    {
      label: 'Client Testimonials',
      value: stats.testimonials,
      icon: MessageSquare,
      color: 'bg-emerald-500/10 text-emerald-600',
      link: '/admin/testimonials',
    },
    {
      label: 'Gallery Showcases',
      value: stats.gallery,
      icon: GalleryHorizontal,
      color: 'bg-purple-500/10 text-purple-600',
      link: '/admin/gallery',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0B2347] to-[#133A73] rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#DEB152]">Overview & Management</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">Welcome to NV Elite Admin</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Manage your properties, testimonials slider, photo gallery, and featured highlights in real-time.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/properties"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#DEB152] hover:bg-[#e8bf68] text-[#0B2347] text-sm font-bold rounded-xl transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add Property</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map(({ label, value, icon: Icon, color, link }) => (
          <Link
            key={label}
            to={link}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-[#0B2347] transition-colors" />
            </div>
            <div className="mt-4">
              <div className="text-3xl font-extrabold text-[#0B2347] tracking-tight">{value}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Properties Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg text-[#0B2347]">Recent Property Listings</h3>
            <p className="text-xs text-slate-500 mt-0.5">Quick glance at properties listed across Tamil Nadu</p>
          </div>
          <Link
            to="/admin/properties"
            className="text-xs font-bold text-[#0B2347] hover:text-[#DEB152] transition-colors"
          >
            View All ({stats.properties}) →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Title / Location</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Featured</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {recentProperties.map((prop) => (
                <tr key={prop.id || prop._id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-[#0B2347] text-sm">{prop.title}</div>
                    <div className="text-xs text-slate-500">{prop.location}</div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-600">{prop.type}</td>
                  <td className="px-6 py-4 font-bold text-[#A8761E]">{prop.priceFormatted}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {prop.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {prop.featured ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        Featured
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Regular</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
