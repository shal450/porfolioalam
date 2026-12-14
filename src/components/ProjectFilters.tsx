"use client";

import { projectMessages } from "../lib/messages/projects";
import { useT } from "../lib/i18n";

export type ProjectSortOption = { value: string; label: string };
export type ProjectSortOrder = "asc" | "desc";

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="project-filter-icon" viewBox="0 0 24 24" width="17" height="17">
      <path
        d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ProjectFilters({
  query,
  onQueryChange,
  categoryOptions,
  category,
  onCategoryChange,
  sortOptions,
  sort,
  onSortChange,
  order,
  onOrderChange,
  searchPlaceholder,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  categoryOptions: string[];
  category: string;
  onCategoryChange: (value: string) => void;
  sortOptions: ProjectSortOption[];
  sort: string;
  onSortChange: (value: string) => void;
  order: ProjectSortOrder;
  onOrderChange: (value: ProjectSortOrder) => void;
  searchPlaceholder?: string;
}) {
  const t = useT(projectMessages);
  const placeholder = searchPlaceholder ?? t("projects.searchProject");

  return (
    <div className="project-filters">
      <label className="project-filter-field">
        <span className="project-filter-label">{t("projects.search")}</span>
        <span className="project-filter-input-wrap">
          <input
            className="project-filter-input"
            type="search"
            placeholder={placeholder}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
          <SearchIcon />
        </span>
      </label>

      <label className="project-filter-field">
        <span className="project-filter-label">{t("projects.category")}</span>
        <select
          className="project-filter-select"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="">{t("projects.chooseCategory")}</option>
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="project-filter-field">
        <span className="project-filter-label">{t("projects.sortBy")}</span>
        <select
          className="project-filter-select"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="project-filter-field">
        <span className="project-filter-label">{t("projects.order")}</span>
        <select
          className="project-filter-select"
          value={order}
          onChange={(event) => onOrderChange(event.target.value as ProjectSortOrder)}
        >
          <option value="asc">{t("projects.orderAsc")}</option>
          <option value="desc">{t("projects.orderDesc")}</option>
        </select>
      </label>
    </div>
  );
}
