import React, { useRef } from 'react';
import { Camera, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  currentImage: string | null;
  onClear: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, currentImage, onClear }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data:image/jpeg;base64, prefix for Gemini API if needed, 
        // but the client usually expects raw base64 or handles it. 
        // For display we keep it. For API, we split it.
        // The service will handle splitting if needed, but let's pass the full string here.
        const rawBase64 = base64String.split(',')[1];
        onImageSelected(rawBase64);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full mb-4">
      {!currentImage ? (
        <div className="flex gap-4">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-500 hover:bg-blue-50 hover:border-primary transition-colors"
          >
            <Camera size={32} className="mb-2 text-primary" />
            <span className="text-sm font-medium">Take Photo / Upload</span>
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden shadow-md">
          <img 
            src={`data:image/jpeg;base64,${currentImage}`} 
            alt="Selected" 
            className="w-full max-h-64 object-cover" 
          />
          <button
            onClick={onClear}
            className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
};