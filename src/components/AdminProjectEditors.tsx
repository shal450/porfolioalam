"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { ProjectImage } from "../lib/design-projects";
import AdminImageManager from "./AdminImageManager";

export type DesignDraft = {
  title: string;
  category: string;
  description: string;
  summary: string;
  images: ProjectImage[];
};

export type ShowcaseDraft = {
  title: string;
  category: string;
  description: string;
  online: boolean;
  link: string;
  images: ProjectImage[];
};

export type ServiceDraft = {
  title: string;
  price: string;
  image: string;
};

const designCategoryOptions = ["Flyers", "Logo", "Affiches", "Agrandissement photo"];

export function DesignProjectEditor({
  initial,
  onCancel,
  onSubmit,
}: {
  initial?: DesignDraft;
  onCancel: () => void;
  onSubmit: (draft: DesignDraft) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Flyers");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [images, setImages] = useState<ProjectImage[]>(initial?.images ?? []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Le titre du projet est obligatoire.");
      return;
    }
    if (!images.length) {
      setError("Ajoutez au moins une image au projet.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await onSubmit({
        title: title.trim(),
        category: category.trim() || "Flyers",
        description: description.trim(),
        summary: summary.trim(),
        images,
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Enregistrement impossible.");
      setBusy(false);
    }
  }

  return (
    <form className="admin-editor-form" onSubmit={handleSubmit}>
      <div className="admin-editor-grid">
        <label>
          Titre du projet
          <input
            name="title"
            placeholder="Nom du projet"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          Catégorie
          <input
            list="admin-design-categories"
            name="category"
            placeholder="Flyers, Logo…"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          />
          <datalist id="admin-design-categories">
            {designCategoryOptions.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </label>
        <label className="admin-field-wide">
          Type de réalisation
          <input
            name="description"
            placeholder="Design graphique, Branding…"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <label className="admin-field-wide">
          Description du projet
          <textarea
            name="summary"
            placeholder="Décrivez le projet, le besoin et votre démarche."
            rows={3}
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
          />
        </label>
        <div className="admin-field-wide">
          <AdminImageManager images={images} label={title || "Projet de design"} onChange={setImages} />
        </div>
      </div>

      {error ? <p className="admin-form-error">{error}</p> : null}

      <div className="admin-editor-actions">
        <button className="admin-btn" disabled={busy} type="button" onClick={onCancel}>
          Annuler
        </button>
        <button className="admin-btn admin-btn-primary" disabled={busy} type="submit">
          {busy ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}

export function ShowcaseProjectEditor({
  initial,
  categoryOptions = [],
  onCancel,
  onSubmit,
}: {
  initial?: ShowcaseDraft;
  categoryOptions?: string[];
  onCancel: () => void;
  onSubmit: (draft: ShowcaseDraft) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? categoryOptions[0] ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [online, setOnline] = useState(initial?.online ?? true);
  const [link, setLink] = useState(initial?.link ?? "");
  const [images, setImages] = useState<ProjectImage[]>(initial?.images ?? []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function chooseStatus(nextOnline: boolean) {
    setOnline(nextOnline);
    if (nextOnline) setImages((current) => current.slice(0, 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Le titre du projet est obligatoire.");
      return;
    }
    if (online && !link.trim()) {
      setError("Indiquez le lien vers l’application ou le site web en ligne.");
      return;
    }
    if (!images.length) {
      setError("Ajoutez au moins une image. Un projet hors ligne peut en contenir plusieurs.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await onSubmit({
        title: title.trim(),
        category: category.trim(),
        description: description.trim(),
        online,
        link: link.trim(),
        images,
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Enregistrement impossible.");
      setBusy(false);
    }
  }

  return (
    <form className="admin-editor-form" onSubmit={handleSubmit}>
      <div className="admin-editor-grid">
        <label className="admin-field-wide">
          Titre du projet
          <input
            name="title"
            placeholder="Nom de l’application ou du site"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        {categoryOptions.length ? (
          <label className="admin-field-wide">
            Catégorie
            <input
              list="admin-showcase-categories"
              name="category"
              placeholder={categoryOptions.join(", ")}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            />
            <datalist id="admin-showcase-categories">
              {categoryOptions.map((option) => (
                <option key={option} value={option} />
              ))}
            </datalist>
          </label>
        ) : null}

        <div className="admin-field-wide">
          <span className="admin-images-label">Statut du projet</span>
          <div className="admin-toggle" role="group" aria-label="Statut du projet">
            <button
              aria-pressed={online}
              className={`admin-toggle-btn${online ? " is-active" : ""}`}
              type="button"
              onClick={() => chooseStatus(true)}
            >
              En ligne
              <small>Une image + description + lien</small>
            </button>
            <button
              aria-pressed={!online}
              className={`admin-toggle-btn${!online ? " is-active" : ""}`}
              type="button"
              onClick={() => chooseStatus(false)}
            >
              Hors ligne
              <small>Plusieurs images + description</small>
            </button>
          </div>
        </div>

        {online && (
          <label className="admin-field-wide">
            Lien de l’application ou du site
            <input
              name="link"
              placeholder="https://exemple.com"
              type="url"
              value={link}
              onChange={(event) => setLink(event.target.value)}
            />
          </label>
        )}

        <label className="admin-field-wide">
          Description
          <textarea
            name="description"
            placeholder="Présentez le projet en quelques phrases."
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <div className="admin-field-wide">
          <AdminImageManager
            images={images}
            label={title || "Projet"}
            max={online ? 1 : 0}
            onChange={setImages}
          />
        </div>
      </div>

      {error ? <p className="admin-form-error">{error}</p> : null}

      <div className="admin-editor-actions">
        <button className="admin-btn" disabled={busy} type="button" onClick={onCancel}>
          Annuler
        </button>
        <button className="admin-btn admin-btn-primary" disabled={busy} type="submit">
          {busy ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}

export function ServiceEditor({
  initial,
  onCancel,
  onSubmit,
}: {
  initial?: ServiceDraft;
  onCancel: () => void;
  onSubmit: (draft: ServiceDraft) => Promise<void>;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [images, setImages] = useState<ProjectImage[]>(
    initial?.image ? [{ src: initial.image, alt: initial.title }] : [],
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Le titre du service est obligatoire.");
      return;
    }
    if (!price.trim()) {
      setError("Indiquez le prix du service.");
      return;
    }
    if (!images.length) {
      setError("Ajoutez une image au service.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      await onSubmit({ title: title.trim(), price: price.trim(), image: images[0].src });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Enregistrement impossible.");
      setBusy(false);
    }
  }

  return (
    <form className="admin-editor-form" onSubmit={handleSubmit}>
      <div className="admin-editor-grid">
        <label>
          Titre du service
          <input
            name="title"
            placeholder="Ex. Création de logo"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          Prix
          <input
            name="price"
            placeholder="Ex. 25 000 FCFA"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>
        <div className="admin-field-wide">
          <AdminImageManager images={images} label={title || "Service"} max={1} onChange={setImages} />
        </div>
      </div>

      {error ? <p className="admin-form-error">{error}</p> : null}

      <div className="admin-editor-actions">
        <button className="admin-btn" disabled={busy} type="button" onClick={onCancel}>
          Annuler
        </button>
        <button className="admin-btn admin-btn-primary" disabled={busy} type="submit">
          {busy ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
