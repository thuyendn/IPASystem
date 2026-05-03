import React, { useMemo, useState } from "react";
import { Icon } from "../../shared/components/Icon";
import { FILTER_OPTIONS, PAGE_SIZE_OPTIONS, STATUS_META } from "./delegation.data";

const STATUS_FILTER_OPTIONS = FILTER_OPTIONS.filter((option) => option.value !== "all");

function DelegationCard({ delegation, onOpenDetail }) {
  const statusMeta = STATUS_META[delegation.status];

  return (
    <button
      className="delegation-card delegation-card--interactive"
      type="button"
      onClick={() => onOpenDetail(delegation.id)}
    >
      <div className="delegation-card__meta-row">
        <span className="delegation-card__id">{delegation.id}</span>
        <span className={`delegation-status ${statusMeta.className}`}>{statusMeta.label}</span>
      </div>

      <h2 className="delegation-card__title">{delegation.title}</h2>

      <div className="delegation-card__detail-group">
        <div className="delegation-card__detail">
          <Icon name="calendar" className="delegation-card__detail-icon" />
          <span>{delegation.dateRange}</span>
        </div>
        <div className="delegation-card__detail">
          <Icon name="users" className="delegation-card__detail-icon" />
          <span>{`${delegation.members} thành viên`}</span>
        </div>
      </div>

      <div className="delegation-card__footer">
        <span className="delegation-card__department">{delegation.department}</span>
        <span className="delegation-card__owner">{delegation.ownerInitials}</span>
      </div>
    </button>
  );
}

function StatusFilterDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const activeOption = useMemo(
    () => FILTER_OPTIONS.find((option) => option.value === value),
    [value]
  );

  return (
    <div className="delegation-filter-menu">
      <button
        className="delegation-select delegation-select--button"
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        <span>{activeOption?.label || "Trạng thái"}</span>
        <Icon name="chevron-down" className="delegation-select__icon delegation-select__icon--static" />
      </button>

      {open ? (
        <div className="delegation-status-menu">
          <button
            className={`delegation-status-menu__item${
              value === "all" ? " delegation-status-menu__item--active" : ""
            }`}
            type="button"
            onClick={() => {
              onChange({ target: { value: "all" } });
              setOpen(false);
            }}
          >
            Tất cả
          </button>
          {STATUS_FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              className={`delegation-status-menu__item${
                value === option.value ? " delegation-status-menu__item--active" : ""
              }`}
              type="button"
              onClick={() => {
                onChange({ target: { value: option.value } });
                setOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function DelegationListView({
  role = "staff",
  query,
  statusFilter,
  pageSize,
  currentPage,
  totalPages,
  filteredCount,
  visibleDelegations,
  onQueryChange,
  onFilterChange,
  onPageSizeChange,
  onOpenCreate,
  onOpenDetail,
  onPageChange,
}) {
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);
  const isManager = role === "manager";

  return (
    <main className="delegation-page">
      <div className="delegation-page__header">
        <div className="delegation-page__heading">
          <div>
            <h1>Danh sách đoàn đến</h1>
            <p>
              {isManager
                ? "Quản lý các đoàn đến và lọc nhanh theo trạng thái xử lý."
                : "Quản lý các đoàn đang phụ trách, tìm kiếm nhanh theo tên hoặc trạng thái."}
            </p>
          </div>
        </div>

        <div className="delegation-toolbar">
          <label className="delegation-search" htmlFor="delegation-search">
            <Icon name="search" className="delegation-search__icon" />
            <input
              id="delegation-search"
              type="search"
              value={query}
              onChange={onQueryChange}
              placeholder="Nhập tên đoàn..."
            />
          </label>

          <StatusFilterDropdown value={statusFilter} onChange={onFilterChange} />

          <button className="delegation-create-button" type="button" onClick={onOpenCreate}>
            <Icon name="plus" className="delegation-create-button__icon" />
            <span>Tạo đoàn</span>
          </button>
        </div>
      </div>

      {visibleDelegations.length ? (
        <div className="delegation-grid">
          {visibleDelegations.map((delegation) => (
            <DelegationCard
              key={delegation.id}
              delegation={delegation}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      ) : (
        <div className="delegation-empty-state">
          <Icon name="search" className="delegation-empty-state__icon" />
          <h2>Không tìm thấy đoàn phù hợp</h2>
          <p>Hãy thay đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái.</p>
        </div>
      )}

      <div className="delegation-pagination-bar">
        <div className="delegation-page-size">
          <span>Hiển thị</span>
          <label className="delegation-select delegation-select--compact">
            <select value={pageSize} onChange={onPageSizeChange}>
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="delegation-select__icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="delegation-pagination">
          <button
            className="delegation-pagination__nav"
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            <Icon name="arrow-left" className="delegation-pagination__arrow" />
            <span>Trước</span>
          </button>

          <div className="delegation-pagination__pages">
            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                className={`delegation-pagination__page${
                  pageNumber === currentPage ? " delegation-pagination__page--active" : ""
                }`}
                type="button"
                onClick={() => onPageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            ))}
          </div>

          <button
            className="delegation-pagination__nav"
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            <span>Sau</span>
            <Icon name="chevron-right" className="delegation-pagination__arrow" />
          </button>
        </div>

        <div className="delegation-total">{`Tổng: ${filteredCount} mục`}</div>
      </div>
    </main>
  );
}
