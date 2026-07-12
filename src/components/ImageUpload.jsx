'use client';
import { useState } from 'react';
import { FaUpload, FaTrash } from 'react-icons/fa';

// ✅ folder prop যোগ হলো (default: 'products') — blog page থেকে folder="blog" পাঠানো যাবে
export default function ImageUpload({ onImageUpload, currentImage, folder = 'products' }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage || '');
  const [error, setError] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // ফাইল সাইজ চেক (৫MB এর বেশি না)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    // ফাইল টাইপ চেক
    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed');
      return;
    }

    setError('');
    setUploading(true);

    // Preview দেখান
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // আপলোড করুন
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder); // ✅ কোন folder এ যাবে সেটা পাঠানো হলো

    try {
      const token = localStorage.getItem('adminToken');

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        onImageUpload(data.url);
        setError('');
      } else {
        setError(data.message || 'Upload failed');
        setPreview(currentImage || '');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setError('Upload failed. Please try again.');
      setPreview(currentImage || '');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview('');
    onImageUpload('');
    setError('');
  };

  return (
    <div className="space-y-2">
      {/* Error Message */}
      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-500 px-3 py-2 rounded-lg text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Preview */}
      {preview && (
        <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-[#333333]">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
          >
            <FaTrash size={12} />
          </button>
        </div>
      )}

      {/* Upload Button */}
      <label className={`inline-flex items-center gap-2 px-4 py-2 bg-[#242424] border ${error ? 'border-red-500' : 'border-[#333333] hover:border-[#D4AF37]'} rounded-xl cursor-pointer transition-all duration-300 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
        <FaUpload className={`${error ? 'text-red-500' : 'text-[#D4AF37]'}`} />
        <span className="text-[#C0C0C0] text-sm">
          {uploading ? 'Uploading...' : 'Upload Image'}
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          disabled={uploading}
        />
      </label>

      {/* Upload Status */}
      {uploading && (
        <div className="flex items-center gap-2 text-sm text-[#888888]">
          <div className="w-4 h-4 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
          Uploading...
        </div>
      )}

      {preview && !uploading && !error && (
        <p className="text-green-500 text-xs">✅ Image uploaded successfully!</p>
      )}
    </div>
  );
}
