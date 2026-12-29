import React, { useState, useEffect } from 'react';
import { Camera, Upload, ZoomIn, X, Trash2, Sparkles, Music } from 'lucide-react';
import { MemoryPhoto } from '../types';
import { soundManager } from '../utils/audio';

const DEFAULT_PHOTOS: MemoryPhoto[] = [
  {
    id: '1',
    url: '/assets/aistudio/IMGP1099_d360ae34.JPG',
    caption: 'Javed Mir wearing a birthday hat 🥳',
    date: 'Birthday Celebration',
  },
  {
    id: '2',
    url: '/assets/aistudio/IMGP1103_3b50d7c4.JPG',
    caption: 'Special moments with Javed Mir & family ❤️',
    date: 'Precious Memories',
  },
  {
    id: '3',
    url: '/assets/aistudio/IMGP1136_c2e8a834.JPG',
    caption: 'Cherished family moments 🏡',
    date: 'Family & Love',
  },
  {
    id: '4',
    url: '/assets/aistudio/20230422_080043_671617cb.jpg',
    caption: 'Javed Mir with family and friends ✨',
    date: 'April 2023',
  },
];

export const PhotoGallery: React.FC = () => {
  const [photos, setPhotos] = useState<MemoryPhoto[]>(() => {
    const saved = localStorage.getItem('javed_mir_gallery_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_PHOTOS;
      }
    }
    return DEFAULT_PHOTOS;
  });

  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);
  const [currentMusic, setCurrentMusic] = useState(soundManager.getCustomMusicName());

  useEffect(() => {
    localStorage.setItem('javed_mir_gallery_v2', JSON.stringify(photos));
  }, [photos]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          const newPhoto: MemoryPhoto = {
            id: Date.now().toString() + Math.random().toString(),
            url: result,
            caption: file.name.replace(/\.[^/.]+$/, ''),
            date: 'Custom Upload',
          };
          setPhotos((prev) => [newPhoto, ...prev]);
          soundManager.playMagicSparkle();
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleMusicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        soundManager.setCustomMusic(result, file.name);
        setCurrentMusic(file.name);
        soundManager.playMagicSparkle();
      }
    };
    reader.readAsDataURL(file);
  };

  const deletePhoto = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <section id="gallery" className="py-24 px-4 bg-gradient-to-b from-[#050B1A] via-[#102B50]/30 to-[#050B1A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="text-center md:text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102B50] border border-[#D4AF37]/30 text-[#FFD700] text-xs font-semibold tracking-wider uppercase">
              <Camera className="w-3.5 h-3.5" />
              <span>Memories & Music</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Memories & Background Music
            </h2>
            <p className="text-slate-300 text-lg">
              Explore memories or upload your own photographs and background music from your PC!
            </p>
            <div className="text-xs text-[#FFD700] bg-[#102B50]/60 border border-[#D4AF37]/30 px-3 py-1.5 rounded-xl inline-flex items-center gap-2">
              <Music className="w-4 h-4 animate-pulse" />
              <span>Current Background Track: <strong>{currentMusic}</strong></span>
            </div>
          </div>

          {/* Upload Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#050B1A] font-bold text-sm shadow-xl shadow-[#D4AF37]/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Upload Photos 📸</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <label className="px-5 py-3 rounded-2xl bg-[#102B50] border border-[#D4AF37]/40 text-[#FFD700] font-bold text-sm shadow-xl hover:bg-[#102B50]/80 active:scale-95 transition-all flex items-center gap-2 cursor-pointer">
              <Music className="w-4 h-4" />
              <span>Upload Music 🎵</span>
              <input
                type="file"
                accept="audio/*"
                onChange={handleMusicUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative rounded-3xl overflow-hidden bg-[#102B50]/40 border border-[#D4AF37]/30 shadow-xl cursor-pointer aspect-[4/3]"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B1A] via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end space-y-1">
                <span className="text-xs text-[#FFD700] font-semibold">
                  {photo.date}
                </span>
                <h3 className="text-white font-bold text-base line-clamp-1">
                  {photo.caption}
                </h3>
              </div>

              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={(e) => deletePhoto(photo.id, e)}
                  className="p-2 rounded-xl bg-[#050B1A]/80 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                  title="Delete photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-[#102B50]/80 border border-[#D4AF37]/50 flex items-center justify-center text-[#FFD700] shadow-xl">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 bg-[#050B1A]/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#102B50]/60 border border-[#D4AF37]/40 rounded-3xl p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#D4AF37]/25">
                <div>
                  <span className="text-xs text-[#FFD700] font-semibold">{selectedPhoto.date}</span>
                  <h3 className="text-xl font-bold text-white">{selectedPhoto.caption}</h3>
                </div>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="p-2.5 rounded-xl bg-[#050B1A] border border-[#D4AF37]/30 text-white hover:text-[#FFD700]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden max-h-[70vh] flex items-center justify-center bg-black/50">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain rounded-xl"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
