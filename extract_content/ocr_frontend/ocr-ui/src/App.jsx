// Code by @Devansh-pandey

import React, { useState, useRef } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [ocrResult, setOcrResult] = useState([]);
  const [processedImage, setProcessedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);
      setOcrResult([]);
    }
  };

  const processImage = async () => {
    if (!image) {
      alert('Please select an image first.');
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('image', image);

    try {
      const response = await axios.post('http://localhost:8000/api/ocr/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.status === 200) {
        const base64Image = `data:image/png;base64,${response.data.processed_image}`;
        setProcessedImage(base64Image);
        setOcrResult(response.data.ocr_text || []);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while processing the image.');
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setProcessedImage(null);
    setOcrResult([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Image Text Extraction</h1>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {processedImage || image ? (
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <img
              src={processedImage || URL.createObjectURL(image)}
              alt="Selected"
              style={{ maxWidth: '50%', height: 'auto', marginTop: '10px', marginBottom: '10px' }}
            />
            <button
              onClick={clearImage}
              style={{
                position: 'absolute',
                top: '5px',
                right: '-10px',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                padding: '5px 10px',
              }}
            >
              ❌
            </button>
          </div>
        ) : null}

        {image && (
          <textarea
            name="textArea"
            style={{
              width: '50%',
              height: '100px',
              marginTop: '10px',
              marginBottom: '20px',
              padding: '10px',
              fontSize: '16px',
              resize: 'none',
            }}
            value={ocrResult.length > 0 ? ocrResult.join("\n") : 'Processing result will appear here...'}
            readOnly
          />
        )}

        <input type="file" ref={fileInputRef} onChange={handleImageChange} />
        {(image || processedImage) && (
          <button 
            onClick={processImage} 
            disabled={!image || loading} 
            style={{ marginTop: '10px' }}
          >
            {loading ? 'Processing...' : 'Process Image'}
          </button>
        )}


      </div>
    </div>
  );
}

export default App;
