import React from "react";
import { Icon } from "../../shared/components/Icon";

function DocumentVersionCard({ version }) {
  return (
    <article className={`meeting-note-viewer-side-card${version.current ? " meeting-note-viewer-side-card--current" : ""}`}>
      <div className="meeting-note-viewer-side-card__top">
        <div className="meeting-note-viewer-side-card__version-row">
          <span className={`meeting-note-viewer-side-card__version${version.current ? " meeting-note-viewer-side-card__version--current" : ""}`}>{version.label}</span>
          {version.current ? <span className="meeting-note-viewer-side-card__badge">Hiện hành</span> : null}
        </div>
      </div>

      <div className="meeting-note-viewer-side-card__file">
        <div className="meeting-note-viewer-side-card__file-icon">
          <Icon name="note" className="meeting-note-viewer-side-card__file-icon-svg" />
        </div>
        <div>
          <strong>{version.fileName}</strong>
          <small>{version.fileMeta}</small>
        </div>
      </div>

      <div className="meeting-note-viewer-side-card__meta">
        <span>
          <Icon name="user-round" className="meeting-note-viewer-side-card__meta-icon" />
          {version.uploader}
        </span>
        <span>
          <Icon name="clock" className="meeting-note-viewer-side-card__meta-icon" />
          {version.uploadedAt}
        </span>
      </div>

      <div className="meeting-note-viewer-side-card__note">{version.note}</div>

      <div className="meeting-note-viewer-side-card__actions">
        {!version.current ? (
          <button className="meeting-note-viewer-side-card__action" type="button">
            <Icon name="eye" className="meeting-note-viewer-side-card__action-icon" />
            <span>Xem</span>
          </button>
        ) : null}
        <button className="meeting-note-viewer-side-card__action" type="button">
          <Icon name="download" className="meeting-note-viewer-side-card__action-icon" />
          <span>Tải</span>
        </button>
      </div>
    </article>
  );
}

function DocumentInfoPanel({ item }) {
  return (
    <div className="meeting-note-viewer-info">
      <section className="meeting-note-viewer-info__section">
        <div className="meeting-note-viewer-info__heading">
          <Icon name="note" className="meeting-note-viewer-info__heading-icon" />
          <h3>Thông tin tệp</h3>
        </div>

        <div className="meeting-note-viewer-info__list">
          <div className="meeting-note-viewer-info__item">
            <Icon name="note" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Tên tệp</span>
              <strong>{item.fileName}</strong>
            </div>
          </div>

          <div className="meeting-note-viewer-info__item">
            <Icon name="download" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Kích thước</span>
              <strong>{item.size}</strong>
            </div>
          </div>

          <div className="meeting-note-viewer-info__item">
            <Icon name="user-round" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Người tải lên</span>
              <strong>{item.uploader}</strong>
            </div>
          </div>

          <div className="meeting-note-viewer-info__item">
            <Icon name="clock" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Thời gian tải lên</span>
              <strong>{item.updatedAt}</strong>
            </div>
          </div>

          <div className="meeting-note-viewer-info__item">
            <Icon name="edit-2" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Mô tả</span>
              <strong className="meeting-note-viewer-info__muted">{item.description}</strong>
            </div>
          </div>
        </div>
      </section>

      <div className="meeting-note-viewer-info__divider" />

      <section className="meeting-note-viewer-info__section">
        <div className="meeting-note-viewer-info__heading">
          <Icon name="briefcase" className="meeting-note-viewer-info__heading-icon" />
          <h3>Thông tin tài liệu</h3>
        </div>

        <div className="meeting-note-viewer-info__list">
          <div className="meeting-note-viewer-info__item">
            <Icon name="calendar" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Buổi làm việc</span>
              <strong>{item.meeting}</strong>
              <small>{item.meetingDate}</small>
            </div>
          </div>

          <div className="meeting-note-viewer-info__item">
            <Icon name="briefcase" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Thuộc đoàn</span>
              <strong>{item.delegation}</strong>
              <small>{item.delegationCode}</small>
            </div>
          </div>

          <div className="meeting-note-viewer-info__item">
            <Icon name="copy" className="meeting-note-viewer-info__item-icon" />
            <div>
              <span>Phiên bản</span>
              <small>{`Tổng cộng ${item.versions.length} phiên bản`}</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function DocumentDetailView({ item, activeTab, onTabChange, onClose }) {
  return (
    <main className="meeting-note-viewer-page document-detail-view">
      <header className="meeting-note-viewer-toolbar">
        <div className="meeting-note-viewer-toolbar__title">
          <div className="meeting-note-viewer-toolbar__file-type">
            <Icon name="note" className="meeting-note-viewer-toolbar__file-type-icon" />
            <span>{item.fileType}</span>
          </div>
          <h1>{item.title}</h1>
          <button className="meeting-note-viewer-toolbar__danger" type="button">Xóa</button>
        </div>

        <div className="meeting-note-viewer-toolbar__actions">
          <div className="meeting-note-viewer-toolbar__zoom">
            <button type="button" aria-label="Thu nhỏ">
              <Icon name="search" className="meeting-note-viewer-toolbar__icon" />
            </button>
            <span>100%</span>
            <button type="button" aria-label="Phóng to">
              <Icon name="plus" className="meeting-note-viewer-toolbar__icon" />
            </button>
          </div>

          <button className="meeting-note-viewer-toolbar__icon-button" type="button" aria-label="Tìm kiếm">
            <Icon name="search" className="meeting-note-viewer-toolbar__icon" />
          </button>

          <button className="meeting-note-viewer-toolbar__outline" type="button">
            <Icon name="download" className="meeting-note-viewer-toolbar__icon" />
            <span>Tải xuống</span>
          </button>

          <button className="meeting-note-viewer-toolbar__icon-button" type="button" aria-label="Đóng" onClick={onClose}>
            <Icon name="x" className="meeting-note-viewer-toolbar__icon" />
          </button>
        </div>
      </header>

      <div className="meeting-note-viewer-body">
        <section className="meeting-note-viewer-preview">
          <article className="meeting-note-viewer-sheet document-detail-view__sheet">
            <div className="meeting-note-viewer-sheet__hero">
              <h2>{item.previewTitle}</h2>
              <p>{item.previewSubtitle}</p>
              <p>{item.previewMeeting}</p>
            </div>

            <div className="meeting-note-viewer-sheet__content document-detail-view__sheet-content">
              {item.previewSections.map((section) => (
                <section key={section.title} className="meeting-note-viewer-sheet__section">
                  <h3>{section.title}</h3>
                  {section.lines.map((line, index) => (
                    <p key={`${section.title}-${index}`}>{line || "\u00a0"}</p>
                  ))}
                </section>
              ))}
            </div>
          </article>
        </section>

        <aside className="meeting-note-viewer-side">
          <div className="meeting-note-viewer-side__tabs" role="tablist" aria-label="Chi tiết tài liệu">
            <button className={`meeting-note-viewer-side__tab${activeTab === "versions" ? " meeting-note-viewer-side__tab--active" : ""}`} type="button" onClick={() => onTabChange("versions")}>
              Phiên bản
            </button>
            <button className={`meeting-note-viewer-side__tab${activeTab === "info" ? " meeting-note-viewer-side__tab--active" : ""}`} type="button" onClick={() => onTabChange("info")}>
              Thông tin chung
            </button>
          </div>

          <div className="meeting-note-viewer-side__content">
            {activeTab === "versions" ? (
              <>
                <button className="meeting-note-viewer-side__upload" type="button">
                  <Icon name="upload" className="meeting-note-viewer-side__upload-icon" />
                  <span>Tải lên phiên bản mới</span>
                </button>
                {item.versions.map((version) => <DocumentVersionCard key={version.id} version={version} />)}
              </>
            ) : null}
            {activeTab === "info" ? <DocumentInfoPanel item={item} /> : null}
          </div>
        </aside>
      </div>
    </main>
  );
}
