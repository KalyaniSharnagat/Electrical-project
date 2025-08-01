import React, { useRef, useState } from 'react';
import '../styles.css';

const ClientProjectImageUpload = () => {
  const [imgSrc, setImgSrc] = useState(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImgSrc(reader.result);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = () => {
    setImgSrc(null);
    setSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="client-upload-section-pro">
      <h2 className="client-upload-title-pro">Upload Your Project Image</h2>
      <div className="client-upload-form-pro">
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="client-upload-input-pro"
          id="client-upload-input-pro"
        />
        <label htmlFor="client-upload-input-pro" className="client-upload-label-pro">
          Choose Image
        </label>
        {imgSrc && (
          <div className="client-upload-preview-pro">
            <img src={imgSrc} alt="Preview" className="client-upload-img-pro" />
            <button type="button" className="client-upload-remove-pro" onClick={handleRemove}>Remove</button>
          </div>
        )}
        {success && <div className="client-upload-success-pro">Image uploaded successfully!</div>}
      </div>
    </div>
  );
};

export default ClientProjectImageUpload; 