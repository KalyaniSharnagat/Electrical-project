import React, { useRef, useState, useEffect } from 'react';
import '../styles.css';

const ClientImageUpload = ({ defaultSrc, alt, className = '', style = {} }) => {
  return (
    <div className={`client-img-upload-pro ${className}`} style={style}>
      <img src={defaultSrc} alt={alt} className="client-img-upload-img-pro" />
    </div>
  );
};

export default ClientImageUpload; 