'use client';

import React, { useState, useCallback } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import { Sparkles, X, Check, ZoomIn } from 'lucide-react';

interface PhotoEditorModalProps {
  imageSrc: string;
  onSave: (dataUrl: string) => void;
  onClose: () => void;
  labels: {
    cropPhoto: string;
    whiteBg: string;
    apply: string;
    cancel: string;
  };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Removes/whitens near-uniform background by sampling border pixels
 * and smoothly blending background pixels to pure white (#ffffff).
 * Runs 100% client-side in Canvas so no photo ever leaves the user's device.
 */
function whitenBackground(ctx: CanvasRenderingContext2D, width: number, height: number, strength = 48) {
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  // Sample top, left, and right border pixels to estimate background color
  const samples: Array<[number, number, number]> = [];
  for (let x = 0; x < width; x += 4) {
    const idx = x * 4;
    samples.push([data[idx], data[idx + 1], data[idx + 2]]);
  }
  for (let y = 0; y < Math.floor(height * 0.6); y += 4) {
    const leftIdx = y * width * 4;
    const rightIdx = (y * width + (width - 1)) * 4;
    samples.push([data[leftIdx], data[leftIdx + 1], data[leftIdx + 2]]);
    samples.push([data[rightIdx], data[rightIdx + 1], data[rightIdx + 2]]);
  }

  let avgR = 0, avgG = 0, avgB = 0;
  for (const [r, g, b] of samples) {
    avgR += r;
    avgG += g;
    avgB += b;
  }
  avgR /= samples.length;
  avgG /= samples.length;
  avgB /= samples.length;

  // Flood-fill from edges to avoid whitening light clothing inside the subject
  const visited = new Uint8Array(width * height);
  const queue: number[] = [];

  const colorDist = (idx: number) => {
    const dr = data[idx] - avgR;
    const dg = data[idx + 1] - avgG;
    const db = data[idx + 2] - avgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  for (let x = 0; x < width; x++) {
    queue.push(x);
    queue.push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    queue.push(y * width);
    queue.push(y * width + (width - 1));
  }

  let head = 0;
  while (head < queue.length) {
    const pos = queue[head++];
    if (visited[pos]) continue;
    visited[pos] = 1;

    const idx = pos * 4;
    const dist = colorDist(idx);
    if (dist <= strength) {
      // Blend smoothly to white
      const factor = dist < strength * 0.6 ? 1 : 1 - (dist - strength * 0.6) / (strength * 0.4);
      data[idx] = Math.round(data[idx] + (255 - data[idx]) * factor);
      data[idx + 1] = Math.round(data[idx + 1] + (255 - data[idx + 1]) * factor);
      data[idx + 2] = Math.round(data[idx + 2] + (255 - data[idx + 2]) * factor);

      const x = pos % width;
      const y = (pos - x) / width;
      if (x > 0 && !visited[pos - 1]) queue.push(pos - 1);
      if (x < width - 1 && !visited[pos + 1]) queue.push(pos + 1);
      if (y > 0 && !visited[pos - width]) queue.push(pos - width);
      if (y < height - 1 && !visited[pos + width]) queue.push(pos + width);
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

export default function PhotoEditorModal({
  imageSrc,
  onSave,
  onClose,
  labels,
}: PhotoEditorModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [makeWhiteBg, setMakeWhiteBg] = useState(false);
  const [bgStrength, setBgStrength] = useState(52);
  const [processing, setProcessing] = useState(false);

  const onCropComplete = useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleApply = async () => {
    if (!croppedAreaPixels) return;
    setProcessing(true);
    try {
      const image = await loadImage(imageSrc);
      const canvas = document.createElement('canvas');
      // 3x4 standard crisp resolution: 360x480
      const targetW = 360;
      const targetH = 480;
      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetW, targetH);

      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        targetW,
        targetH
      );

      if (makeWhiteBg) {
        whitenBackground(ctx, targetW, targetH, bgStrength);
      }

      const resultDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      onSave(resultDataUrl);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-semibold text-slate-900">{labels.cropPhoto} (3×4)</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative h-72 w-full bg-slate-900">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={3 / 4}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-center gap-3">
            <ZoomIn className="h-4 w-4 shrink-0 text-slate-500" />
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <label className="flex cursor-pointer items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Sparkles className="h-4 w-4 text-blue-600" />
                {labels.whiteBg}
              </span>
              <input
                type="checkbox"
                checked={makeWhiteBg}
                onChange={(e) => setMakeWhiteBg(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </label>
            {makeWhiteBg && (
              <div className="mt-2.5 flex items-center gap-2">
                <span className="text-xs text-slate-500">Kuchlilik:</span>
                <input
                  type="range"
                  min={25}
                  max={95}
                  step={1}
                  value={bgStrength}
                  onChange={(e) => setBgStrength(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {labels.cancel}
            </button>
            <button
              type="button"
              onClick={handleApply}
              disabled={processing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-blue-700 disabled:opacity-50"
            >
              <Check className="h-4 w-4" />
              {labels.apply}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
