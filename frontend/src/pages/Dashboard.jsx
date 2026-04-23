import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Plus, MapPin, Calendar, Phone, Edit, Trash2, X, PackageSearch } from 'lucide-react';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('Lost');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [contactInfo, setContactInfo] = useState('');

  const token = localStorage.getItem('token');
  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchItems = async (query = '') => {
    try {
      const url = query ? `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/items/search?name=${query}` : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/items`;
      const res = await axios.get(url, config);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchItems(searchQuery);
  };

  const resetForm = () => {
    setItemName('');
    setDescription('');
    setType('Lost');
    setLocation('');
    setDate('');
    setContactInfo('');
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setItemName(item.itemName);
    setDescription(item.description);
    setType(item.type);
    setLocation(item.location);
    setDate(new Date(item.date).toISOString().split('T')[0]);
    setContactInfo(item.contactInfo);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const itemData = { itemName, description, type, location, date, contactInfo };
    try {
      if (editingItem) {
        await axios.put(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/items/${editingItem._id}`, itemData, config);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/items`, itemData, config);
      }
      resetForm();
      fetchItems(searchQuery);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/items/${id}`, config);
        fetchItems(searchQuery);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="pb-16 animate-fade-in relative z-10 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-slate-900/40 p-6 rounded-[2rem] border border-slate-700/50 backdrop-blur-xl shadow-xl shadow-black/20 w-full">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Dashboard</h1>
          <p className="text-slate-400 font-medium">Manage and find lost items easily.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <form onSubmit={handleSearch} className="flex relative w-full sm:w-auto group/search">
            <input 
              type="text" 
              placeholder="Search items..." 
              className="input-field pl-12 w-full sm:w-72 shadow-sm focus:w-80 transition-all duration-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="w-5 h-5 absolute left-4 top-4 text-slate-500 group-focus-within/search:text-fuchsia-500 transition-colors" />
            <button type="submit" className="hidden">Search</button>
          </form>
          
          <button onClick={() => setIsModalOpen(true)} className="btn-primary whitespace-nowrap w-full sm:w-auto">
            <Plus className="w-5 h-5 mr-1" /> Add Item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map(item => (
          <div key={item._id} className="glass-card p-8 flex flex-col hover:-translate-y-2 transition-all duration-500 group">
            <div className={`absolute top-0 right-0 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-lg rounded-bl-3xl ${item.type === 'Lost' ? 'bg-gradient-to-r from-rose-500 to-pink-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`}>
              {item.type}
            </div>
            
            <h3 className="text-2xl font-black mb-3 text-white mt-4 group-hover:text-fuchsia-400 transition-colors">{item.itemName}</h3>
            <p className="text-slate-400 mb-8 line-clamp-3 flex-grow text-sm leading-relaxed font-medium">{item.description}</p>
            
            <div className="space-y-4 text-sm text-slate-300 mb-8 font-semibold bg-black/30 p-5 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-fuchsia-500" /> {item.location}</div>
              <div className="flex items-center gap-3"><Calendar className="w-4 h-4 text-cyan-500" /> {new Date(item.date).toLocaleDateString()}</div>
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-emerald-500" /> {item.contactInfo}</div>
            </div>
            
            <div className="flex gap-3 mt-auto relative z-10 w-full">
              <button onClick={() => openEditModal(item)} className="btn-secondary flex-1 border-white/10 hover:border-cyan-500/50 hover:text-cyan-400">
                <Edit className="w-4 h-4" /> Edit
              </button>
              <button onClick={() => handleDelete(item._id)} className="btn-secondary flex-1 border-white/10 hover:border-rose-500/50 hover:text-rose-400">
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full py-24 text-center animate-float">
            <div className="glass-card max-w-md mx-auto p-12 flex flex-col items-center border border-slate-700">
              <div className="bg-slate-800 p-6 rounded-full mb-6 shadow-2xl">
                <PackageSearch className="w-16 h-16 text-slate-500" />
              </div>
              <p className="text-2xl font-black text-white mb-3">No items found</p>
              <p className="text-slate-400 font-medium">Try adjusting your search criteria or report a new lost/found item to see it here.</p>
            </div>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
          <div className="glass-card w-full max-w-2xl p-10 max-h-[90vh] overflow-y-auto animate-slide-up relative mt-10 border-slate-600">
            <button onClick={resetForm} className="absolute top-6 right-6 text-slate-400 hover:text-white bg-slate-800 hover:bg-rose-500 rounded-full p-2 transition-all">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-3xl font-black mb-8 text-white flex items-center gap-3 drop-shadow-md">
              {editingItem ? <Edit className="w-8 h-8 text-cyan-400"/> : <Plus className="w-8 h-8 text-fuchsia-400"/>} 
              {editingItem ? 'Edit Item' : 'Report an Item'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 tracking-wide uppercase">Item Name</label>
                <input type="text" className="input-field" value={itemName} onChange={e => setItemName(e.target.value)} required placeholder="e.g. Blue Backpack" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 tracking-wide uppercase">Description</label>
                <textarea className="input-field" rows="4" value={description} onChange={e => setDescription(e.target.value)} required placeholder="Describe the item explicitly..."></textarea>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2 tracking-wide uppercase">Type</label>
                  <select className="input-field" value={type} onChange={e => setType(e.target.value)}>
                    <option value="Lost">Lost</option>
                    <option value="Found">Found</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2 tracking-wide uppercase">Date</label>
                  <input type="date" className="input-field" style={{colorScheme: 'dark'}} value={date} onChange={e => setDate(e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 tracking-wide uppercase">Location</label>
                <input type="text" className="input-field" value={location} onChange={e => setLocation(e.target.value)} required placeholder="Where was it lost/found?" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 tracking-wide uppercase">Contact Info</label>
                <input type="text" className="input-field" value={contactInfo} onChange={e => setContactInfo(e.target.value)} placeholder="Phone number or email" required />
              </div>
              <div className="pt-8 flex justify-end gap-4 border-t border-slate-700/50 mt-8">
                <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">
                  {editingItem ? 'Save Changes' : 'Publish Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
