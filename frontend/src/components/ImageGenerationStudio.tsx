import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { generationsApi, GenerationResponse } from '../services/api';

const STYLES = ['realistic', 'artistic', 'cartoon', 'abstract', 'vintage'];

const ImageGenerationStudio: React.FC = () => {
  const { logout, user } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState(STYLES[0]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedImageFile, setUploadedImageFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [generations, setGenerations] = useState<GenerationResponse[]>([]);
  const [retryCount, setRetryCount] = useState(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    loadGenerations();
  }, []);

  const loadGenerations = async () => {
    try {
      const data = await generationsApi.getGenerations(5);
      setGenerations(data);
    } catch (err) {
      console.error('Failed to load generations:', err);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (file.size > maxSize) {
      setError('Image size must be less than 10MB');
      return;
    }

    // Validate file type
    if (!file.type.match(/^image\/(jpeg|jpg|png)$/)) {
      setError('Only JPEG and PNG images are allowed');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImage(reader.result as string);
      setUploadedImageFile(file);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const convertImageToBase64 = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setError('');
    setIsGenerating(true);
    setRetryCount(0);

    // Create AbortController for this request
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      let imageUploadUrl: string | undefined;

      if (uploadedImageFile) {
        // Convert image to base64 URL (simplified - in production, upload to server first)
        imageUploadUrl = await convertImageToBase64(uploadedImageFile);
      }

      const result = await generationsApi.createGeneration(
        {
          prompt,
          style,
          imageUpload: imageUploadUrl,
        },
        abortController.signal
      );

      if (abortController.signal.aborted) {
        return;
      }

      if ('message' in result && result.message === 'Model overloaded') {
        setError('Model overloaded. Please try again.');
        setIsGenerating(false);
        return;
      }

      // Success
      const newGeneration = result as GenerationResponse;
      setGenerations((prev) => [newGeneration, ...prev.slice(0, 4)]);
      setRetryCount(0);
      setIsGenerating(false);
    } catch (err: unknown) {
      if (abortController.signal.aborted) {
        setIsGenerating(false);
        setError('Generation aborted');
        abortControllerRef.current = null;
        return;
      }

      if (err && typeof err === 'object') {
        // Check if it's an axios cancel error
        if ('code' in err && err.code === 'ERR_CANCELED') {
          setIsGenerating(false);
          setError('Generation aborted');
          abortControllerRef.current = null;
          return;
        }

        // Check if it's an axios error response
        if ('response' in err) {
          const axiosError = err as { response?: { data?: { message?: string; error?: string } } };
          const errorMessage = axiosError.response?.data?.message || axiosError.response?.data?.error || 'Generation failed';
          setError(errorMessage);
        } else {
          setError('An unexpected error occurred');
        }
      } else {
        setError('An unexpected error occurred');
      }
      setIsGenerating(false);
      abortControllerRef.current = null;
    }
  }, [prompt, style, uploadedImageFile]);

  const handleRetry = () => {
    if (retryCount >= 3) {
      setError('Maximum retry attempts (3) reached. Please try again later.');
      return;
    }
    setRetryCount((prev) => prev + 1);
    // Clear error before retrying
    setError('');
    handleGenerate();
  };

  const handleAbort = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsGenerating(false);
      setError('Generation aborted');
    }
  };

  const handleRestoreGeneration = (generation: GenerationResponse) => {
    setPrompt(generation.prompt);
    setStyle(generation.style);
    setUploadedImage(null);
    setUploadedImageFile(null);
    setError('');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearImage = () => {
    setUploadedImage(null);
    setUploadedImageFile(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Image Generation Studio</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600" aria-label="Logged in user">
                {user?.email}
              </span>
              <button
                onClick={logout}
                className="btn-secondary text-sm"
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" role="main">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Generation Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Create New Generation</h2>

              {/* Image Upload */}
              <div className="mb-6">
                <label htmlFor="image-upload" className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Image (Optional, max 10MB, JPEG/PNG)
                </label>
                {uploadedImage ? (
                  <div className="relative inline-block">
                    <img
                      src={uploadedImage}
                      alt="Preview"
                      className="max-w-full h-auto max-h-64 rounded-lg shadow-md"
                    />
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                      aria-label="Remove image"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/jpeg,image/png,image/jpg"
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={isGenerating}
                      aria-label="Upload image"
                    />
                    <label
                      htmlFor="image-upload"
                      className="cursor-pointer block"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          document.getElementById('image-upload')?.click();
                        }
                      }}
                      role="button"
                      aria-label="Click to upload image"
                    >
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Click to upload image
                      </span>
                      <span className="mt-1 block text-xs text-gray-500">JPEG or PNG, max 10MB</span>
                    </label>
                  </div>
                )}
              </div>

              {/* Prompt Input */}
              <div className="mb-6">
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
                  Prompt
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={4}
                  className="input-field"
                  placeholder="Describe the image you want to generate..."
                  disabled={isGenerating}
                  aria-required="true"
                />
              </div>

              {/* Style Dropdown */}
              <div className="mb-6">
                <label htmlFor="style" className="block text-sm font-medium text-gray-700 mb-2">
                  Style
                </label>
                <select
                  id="style"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="input-field"
                  disabled={isGenerating}
                  aria-label="Select image style"
                >
                  {STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  className="mb-6 bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded relative"
                  role="alert"
                  aria-live="polite"
                >
                  <div className="flex justify-between items-center">
                    <span>{error}</span>
                    {error.includes('Model overloaded') && retryCount < 3 && (
                      <button
                        onClick={handleRetry}
                        className="ml-4 text-sm font-medium text-red-800 hover:text-red-900 underline focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                        aria-label={`Retry generation (${retryCount + 1} of 3)`}
                      >
                        Retry
                      </button>
                    )}
                  </div>
                  {retryCount >= 3 && error.includes('Model overloaded') && (
                    <p className="mt-2 text-sm">Maximum retry attempts reached. Please try again later.</p>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                  aria-busy={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Generating...
                    </>
                  ) : (
                    'Generate'
                  )}
                </button>
                {isGenerating && (
                  <button
                    onClick={handleAbort}
                    className="btn-secondary"
                    aria-label="Abort generation"
                  >
                    Abort
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Recent Generations */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Recent Generations</h2>
              {generations.length === 0 ? (
                <p className="text-gray-500 text-sm">No generations yet. Create your first one!</p>
              ) : (
                <div className="space-y-4" role="list" aria-label="Recent generations">
                  {generations.map((generation) => (
                    <button
                      key={generation.id}
                      onClick={() => handleRestoreGeneration(generation)}
                      className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                      role="listitem"
                      aria-label={`Restore generation from ${new Date(generation.createdAt).toLocaleString()}`}
                    >
                      <img
                        src={generation.imageUrl}
                        alt={generation.prompt}
                        className="w-full h-32 object-cover rounded mb-2"
                        loading="lazy"
                      />
                      <p className="text-sm font-medium text-gray-900 truncate">{generation.prompt}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-500 capitalize">{generation.style}</span>
                        <span className="text-xs text-gray-400">
                          {new Date(generation.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ImageGenerationStudio;

