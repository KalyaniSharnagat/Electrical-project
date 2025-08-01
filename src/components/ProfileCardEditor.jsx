import React, { useState, useRef, useEffect } from 'react';
import '../styles.css';

const ProfileCardEditor = ({ storageKey, defaultImg, defaultName, defaultRole, defaultDesc, editable = true }) => {
  const [img, setImg] = useState(defaultImg || '');
  const [name, setName] = useState(defaultName || '');
  const [role, setRole] = useState(defaultRole || '');
  const [desc, setDesc] = useState(defaultDesc || '');
  const [editing, setEditing] = useState(false);
  const fileInputRef = useRef();

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const data = JSON.parse(saved);
      setImg(data.img || '');
      setName(data.name || '');
      setRole(data.role || '');
      setDesc(data.desc || '');
    }
  }, [storageKey]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify({ img, name, role, desc }));
  }, [img, name, role, desc, storageKey]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImg(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => setImg('');

  const handleEdit = () => setEditing(true);
  const handleCancel = () => setEditing(false);
  const handleSave = () => setEditing(false);

  return (
    <div className="profile-card-editor-pro">
      <div className="profile-card-img-wrap-pro">
        <img
          src={img || defaultImg}
          alt="Profile"
          className="profile-card-img-pro"
        />
        {editable && (
          <>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              ref={fileInputRef}
              onChange={handleImageChange}
            />
            <button className="profile-card-img-btn-pro" onClick={() => fileInputRef.current.click()}>
              {img ? 'Change' : 'Upload'}
            </button>
            {img && <button className="profile-card-img-btn-pro remove" onClick={handleRemoveImage}>Remove</button>}
          </>
        )}
      </div>
      {editing ? (
        <div className="profile-card-fields-pro">
          <input
            className="profile-card-input-pro"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Name"
          />
          <input
            className="profile-card-input-pro"
            value={role}
            onChange={e => setRole(e.target.value)}
            placeholder="Role/Title"
          />
          <textarea
            className="profile-card-input-pro"
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="Description"
            rows={2}
          />
          <div className="profile-card-btns-pro">
            <button className="profile-card-save-pro" onClick={handleSave}>Save</button>
            <button className="profile-card-cancel-pro" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className="profile-card-info-pro">
          <div className="profile-card-name-pro">{name || defaultName}</div>
          <div className="profile-card-role-pro">{role || defaultRole}</div>
          <div className="profile-card-desc-pro">{desc || defaultDesc}</div>
          {editable && <button className="profile-card-edit-pro" onClick={handleEdit}>Edit</button>}
        </div>
      )}
    </div>
  );
};

export default ProfileCardEditor; 