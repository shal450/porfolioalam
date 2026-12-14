"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectImage } from "../lib/design-projects";
import { uploadProjectImages } from "../lib/admin-projects";

export default function AdminImageManager({
  images,
  onChange,
  max = 0,
  label = "Image du projet",
}: {
  images: ProjectImage[];
  onChange: (images: ProjectImage[]) => void;
  /** Nombre maximum d’images (0 = illimité). */
  max?: number;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const reachMax = max > 0 && images.length >= max;

  async function handleFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    const allowed = max > 0 ? files.slice(0, Math.max(0, max - images.length)) : files;
    if (!allowed.length) {
      setError(`Maximum atteint (${max} image${max > 1 ? "s" : ""}).`);
      return;
    }

    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadProjectImages(allowed, label);
      const next = [...images, ...uploaded];
      onChange(max > 0 ? next.slice(0, max) : next);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Téléversement impossible.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function move(index: number, offset: number) {
    const target = index + offset;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  }

  return (
    <div className="admin-images">
      <div className="admin-images-head">
        <span className="admin-images-label">Images du projet</span>
        <small>
          {max > 0
            ? `${images.length} / ${max} image`
            : `${images.length} image${images.length > 1 ? "s" : ""}`}
        </small>
      </div>

      {images.length ? (
        <div className="admin-images-grid">
          {images.map((image, index) => (
            <figure className="admin-image-tile" key={`${image.src}-${index}`}>
              <div className="admin-image-thumb">
                <Image alt={image.alt} fill sizes="160px" src={image.src} />
                {index === 0 && <span className="admin-image-flag">Principale</span>}
              </div>
              <div className="admin-image-tools">
                <button
                  aria-label="Déplacer vers la gauche"
                  className="admin-icon-btn"
                  disabled={index === 0}
                  type="button"
                  onClick={() => move(index, -1)}
                >
                  ‹
                </button>
                <button
                  aria-label="Déplacer vers la droite"
                  className="admin-icon-btn"
                  disabled={index === images.length - 1}
                  type="button"
                  onClick={() => move(index, 1)}
                >
                  ›
                </button>
                <button
                  aria-label="Retirer cette image"
                  className="admin-icon-btn admin-icon-btn-danger"
                  type="button"
                  onClick={() => onChange(images.filter((_, position) => position !== index))}
                >
                  ×
                </button>
              </div>
            </figure>
          ))}
        </div>
      ) : (
        <p className="admin-images-empty">Aucune image pour le moment.</p>
      )}

      <div className="admin-images-actions">
        <button
          className="admin-btn admin-btn-primary"
          disabled={busy || reachMax}
          type="button"
          onClick={() => inputRef.current?.click()}
        >
          {busy ? "Téléversement…" : "Téléverser depuis mon ordinateur"}
        </button>
        <input
          ref={inputRef}
          accept="image/*"
          hidden
          multiple={max !== 1}
          type="file"
          onChange={handleFiles}
        />
      </div>

      {error ? <p className="admin-form-error">{error}</p> : null}
    </div>
  );
}
