import React, { useState } from 'react';
import { Edit2, Save, X } from 'lucide-react';

const EditableText = ({ 
  initialText, 
  storageKey, 
  isAdmin, 
  className = "", 
  tag = "p",
  placeholder = "Enter text..." 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved || initialText;
  });

  const handleSave = () => {
    localStorage.setItem(storageKey, text);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setText(localStorage.getItem(storageKey) || initialText);
    setIsEditing(false);
  };

  const Tag = tag;

  if (isEditing) {
    return (
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={`w-full p-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
          placeholder={placeholder}
          rows={3}
        />
        <div className="absolute top-2 right-2 flex gap-1">
          <button
            onClick={handleSave}
            className="bg-green-500 text-white p-1 rounded hover:bg-green-600 transition-colors"
            title="Save"
          >
            <Save size={14} />
          </button>
          <button
            onClick={handleCancel}
            className="bg-red-500 text-white p-1 rounded hover:bg-red-600 transition-colors"
            title="Cancel"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group">
      <Tag className={className}>{text}</Tag>
      {isAdmin && (
        <button
          onClick={() => setIsEditing(true)}
          className="absolute -top-2 -right-2 bg-blue-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600"
          title="Edit text"
        >
          <Edit2 size={12} />
        </button>
      )}
    </div>
  );
};

export default EditableText; 