import React, { useState } from 'react';

interface MediaUploaderProps {
  onUpload: (files: string[]) => void;
  type: 'image' | 'video';
  maxFiles?: number;
}

export const MediaUploader: React.FC<MediaUploaderProps> = ({ onUpload, type, maxFiles = 10 }) => {
  const [files, setFiles] = useState<string[]>([]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const urls = selectedFiles.map(file => URL.createObjectURL(file));
    const newFiles = [...files, ...urls].slice(0, maxFiles);
    setFiles(newFiles);
    onUpload(newFiles);
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onUpload(newFiles);
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-[#722F37] transition-all">
          <div className="text-4xl mb-2">{type === 'image' ? '📷' : '🎥'}</div>
          <p className="text-gray-600">
            Click to upload {type}s ({files.length}/{maxFiles})
          </p>
          <input
            type="file"
            accept={type === 'image' ? 'image/*' : 'video/*'}
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      </label>

      {files.length > 0 && (
        <div className="grid grid-cols-4 gap-4">
          {files.map((file, index) => (
            <div key={index} className="relative group">
              {type === 'image' ? (
                <img src={file} alt={`Upload ${index}`} className="w-full h-24 object-cover rounded-lg" />
              ) : (
                <video src={file} className="w-full h-24 object-cover rounded-lg" />
              )}
              <button
                onClick={() => removeFile(index)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 opacity-0 group-hover:opacity-100 transition-all"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
