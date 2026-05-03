import React, { useMemo, useState } from "react";
import { Icon } from "../../shared/components/Icon";

const FILTERS = {
  delegation: ["Tất cả đoàn", "Tập đoàn ABC", "Samsung Electronics", "Toyota Motor", "Airbus"],
  pageSize: [5, 10, 15],
};

const MEETING_NOTES = [
  {
    id: "bb-1",
    title: "Biên bản phân tích tài chính dự án KCN",
    delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
    version: "v2",
    updatedAt: "30/12/2024",
    fileName: "bien-ban-hop-don-doan-v2.pdf",
    fileType: "DOC",
    uploader: "Nguyễn Văn A",
    uploadedAt: "15/01/2026 21:30:00",
    description: "Cập nhật danh sách người tham dự và nội dung kết luận",
    meeting: "Buổi làm việc tại Sở KH&ĐT",
    meetingDate: "15/02/2026",
    previewTitle: "BẢNG PHÂN TÍCH TÀI CHÍNH DỰ ÁN KCN",
    previewSubtitle: "Tập đoàn ABC - khảo sát đầu tư KCN",
    previewMeeting: "Họp thảo luận kế hoạch đầu tư",
    previewSections: [
      {
        title: "I. THÔNG TIN CHUNG",
        lines: [
          "Vào hồi 9h00 ngày 15/01/2025, tại phòng họp A - UBND tỉnh, diễn ra buổi làm việc giữa Ban lãnh đạo UBND tỉnh và đại diện Tập đoàn ABC - khảo sát đầu tư KCN. Nội dung cuộc họp tập trung vào các vấn đề liên quan đến dự án đầu tư.",
        ],
      },
      {
        title: "II. THÀNH PHẦN THAM DỰ",
        lines: [
          "A. Phía UBND tỉnh:",
          "Ông Nguyễn Văn A - Chủ tịch UBND tỉnh (Chủ trì)",
          "Bà Trần Thị B - Giám đốc Sở KH&ĐT",
          "Ông Lê Văn C - Trưởng phòng Đầu tư nước ngoài",
          "",
          "B. Phía đối tác:",
          "Mr. John Smith - CEO",
          "Ms. Sarah Johnson - Investment Director",
          "Mr. David Lee - Project Manager",
        ],
      },
      {
        title: "III. NỘI DUNG CUỘC HỌP",
        lines: [
          "1. Thống nhất nội dung phân tích tài chính sơ bộ cho giai đoạn một.",
          "2. Làm rõ phạm vi tài liệu cần bổ sung sau buổi làm việc.",
          "3. Giao đầu mối hai bên tiếp tục hoàn thiện hồ sơ.",
        ],
      },
    ],
    versions: [
      {
        id: "v2",
        label: "v2",
        current: true,
        fileName: "bien-ban-hop-don-doan-v2.pdf",
        fileMeta: "PDF • 2.50 MB",
        uploader: "Nguyễn Văn A",
        uploadedAt: "15/01/2026 21:30",
        note: "Cập nhật danh sách người tham dự và nội dung kết luận",
      },
      {
        id: "v1",
        label: "v1",
        current: false,
        fileName: "bien-ban-hop-don-doan-v1.pdf",
        fileMeta: "PDF • 2.30 MB",
        uploader: "Nguyễn Văn A",
        uploadedAt: "15/01/2026 17:15",
        note: "Biên bản ban đầu",
      },
    ],
  },
  {
    id: "bb-2",
    title: "Khảo sát mở rộng nhà máy sản xuất",
    delegation: "Samsung Electronics - Hội nghị đầu tư",
    version: "v3",
    updatedAt: "05/01/2025",
    fileName: "khao-sat-mo-rong-nha-may-v3.pdf",
    fileType: "DOC",
    uploader: "Lê Văn C",
    uploadedAt: "05/01/2025 14:00:00",
    description: "Biên bản khảo sát hiện trường và kết luận của đoàn công tác",
    meeting: "Khảo sát nhà máy sản xuất",
    meetingDate: "05/01/2025",
    previewTitle: "BIÊN BẢN KHẢO SÁT MỞ RỘNG NHÀ MÁY",
    previewSubtitle: "Samsung Electronics - Hội nghị đầu tư",
    previewMeeting: "Khảo sát nhà máy sản xuất",
    previewSections: [
      {
        title: "I. THÔNG TIN CHUNG",
        lines: ["Biên bản ghi nhận hiện trạng khu vực mở rộng và các hạng mục hạ tầng liên quan."],
      },
    ],
    versions: [
      {
        id: "v3",
        label: "v3",
        current: true,
        fileName: "khao-sat-mo-rong-nha-may-v3.pdf",
        fileMeta: "PDF • 4.10 MB",
        uploader: "Lê Văn C",
        uploadedAt: "05/01/2025 14:00",
        note: "Bản cập nhật sau buổi khảo sát",
      },
    ],
  },
];

function MeetingNoteCard({ item, onView }) {
  return (
    <article className="meeting-note-card">
      <div className="meeting-note-card__icon-wrap">
        <Icon name="note" className="meeting-note-card__icon" />
      </div>

      <div className="meeting-note-card__body">
        <div className="meeting-note-card__title-block">
          <h3>{item.title}</h3>
          <p>{item.delegation}</p>
        </div>

        <div className="meeting-note-card__meta-bar">
          <span>Phiên bản hiện hành: <strong>{item.version}</strong></span>
          <span className="meeting-note-card__meta-dot">•</span>
          <span>Cập nhật lần cuối: {item.updatedAt}</span>
        </div>

        <div className="meeting-note-card__actions">
          <button className="meeting-note-card__button meeting-note-card__button--primary" type="button" onClick={() => onView(item)}>
            <Icon name="eye" className="meeting-note-card__button-icon" />
            <span>Xem biên bản</span>
          </button>

          <button className="meeting-note-card__button" type="button">
            <Icon name="edit-2" className="meeting-note-card__button-icon" />
            <span>Chỉnh sửa</span>
          </button>

          <button className="meeting-note-card__button" type="button">
            <Icon name="download" className="meeting-note-card__button-icon" />
            <span>Xuất file</span>
          </button>

          <button className="meeting-note-card__icon-button" type="button" aria-label={`Xóa biên bản ${item.id}`}>
            <Icon name="trash-2" className="meeting-note-card__icon-button-icon" />
          </button>
        </div>
      </div>
    </article>
  );
}

function MeetingNoteVersionCard({ version }) {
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

function MeetingNoteInfoPanel({ item }) {
  return (
    <div className="meeting-note-viewer-info">
      <section className="meeting-note-viewer-info__section">
        <div className="meeting-note-viewer-info__heading">
          <Icon name="note" className="meeting-note-viewer-info__heading-icon" />
          <h3>Thông tin tệp</h3>
        </div>
        <div className="meeting-note-viewer-info__list">
          <div className="meeting-note-viewer-info__item">
            <Icon name="user-round" className="meeting-note-viewer-info__item-icon" />
            <div><span>Người tải lên</span><strong>{item.uploader}</strong></div>
          </div>
          <div className="meeting-note-viewer-info__item">
            <Icon name="clock" className="meeting-note-viewer-info__item-icon" />
            <div><span>Thời gian tải lên</span><strong>{item.uploadedAt}</strong></div>
          </div>
          <div className="meeting-note-viewer-info__item">
            <Icon name="edit-2" className="meeting-note-viewer-info__item-icon" />
            <div><span>Mô tả</span><strong className="meeting-note-viewer-info__muted">{item.description}</strong></div>
          </div>
        </div>
      </section>

      <div className="meeting-note-viewer-info__divider" />

      <section className="meeting-note-viewer-info__section">
        <div className="meeting-note-viewer-info__heading">
          <Icon name="briefcase" className="meeting-note-viewer-info__heading-icon" />
          <h3>Thông tin biên bản</h3>
        </div>
        <div className="meeting-note-viewer-info__list">
          <div className="meeting-note-viewer-info__item">
            <Icon name="calendar" className="meeting-note-viewer-info__item-icon" />
            <div><span>Buổi làm việc</span><strong>{item.meeting}</strong><small>{item.meetingDate}</small></div>
          </div>
          <div className="meeting-note-viewer-info__item">
            <Icon name="copy" className="meeting-note-viewer-info__item-icon" />
            <div><span>Phiên bản</span><small>{`Tổng cộng ${item.versions.length} phiên bản`}</small></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MeetingNoteViewer({ item, activeTab, onTabChange, onClose }) {
  return (
    <main className="meeting-note-viewer-page">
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
              <Icon name="search" className="meeting-note-viewer-toolbar__icon" />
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
          <article className="meeting-note-viewer-sheet">
            <div className="meeting-note-viewer-sheet__hero">
              <h2>{item.previewTitle}</h2>
              <p>{item.previewSubtitle}</p>
              <p>{item.previewMeeting}</p>
            </div>

            <div className="meeting-note-viewer-sheet__content">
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
          <div className="meeting-note-viewer-side__tabs" role="tablist" aria-label="Chi tiết biên bản">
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
                {item.versions.map((version) => <MeetingNoteVersionCard key={version.id} version={version} />)}
              </>
            ) : null}
            {activeTab === "info" ? <MeetingNoteInfoPanel item={item} /> : null}
          </div>
        </aside>
      </div>
    </main>
  );
}

export function MeetingNotePage() {
  const [delegationFilter, setDelegationFilter] = useState(FILTERS.delegation[0]);
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedNote, setSelectedNote] = useState(null);
  const [viewerTab, setViewerTab] = useState("versions");

  const filteredNotes = useMemo(() => {
    return MEETING_NOTES.filter((item) => {
      return delegationFilter === FILTERS.delegation[0] || item.delegation.includes(delegationFilter);
    });
  }, [delegationFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredNotes.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedNotes = filteredNotes.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleDelegationChange = (event) => {
    setDelegationFilter(event.target.value);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (event) => {
    setPageSize(Number(event.target.value));
    setCurrentPage(1);
  };

  const handleOpenNote = (item) => {
    setSelectedNote(item);
    setViewerTab("versions");
  };

  if (selectedNote) {
    return <MeetingNoteViewer item={selectedNote} activeTab={viewerTab} onTabChange={setViewerTab} onClose={() => setSelectedNote(null)} />;
  }

  return (
    <main className="meeting-note-page">
      <section className="meeting-note-page__header">
        <div className="meeting-note-page__title-wrap">
          <h1>Biên bản</h1>
          <p>Quản lý biên bản các buổi làm việc đã diễn ra</p>
        </div>

        <label className="meeting-note-page__filter">
          <select value={delegationFilter} onChange={handleDelegationChange}>
            {FILTERS.delegation.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Icon name="chevron-down" className="meeting-note-page__filter-icon" />
        </label>
      </section>

      <section className="meeting-note-page__list-wrap">
        <div className="meeting-note-page__list">
          {pagedNotes.map((item) => (
            <MeetingNoteCard key={item.id} item={item} onView={handleOpenNote} />
          ))}
        </div>
      </section>

      <div className="meeting-note-page__footer">
        <div className="meeting-note-page__page-size">
          <span>Hiển thị</span>
          <label className="meeting-note-page__page-size-select">
            <select value={pageSize} onChange={handlePageSizeChange}>
              {FILTERS.pageSize.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="meeting-note-page__page-size-icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="meeting-note-page__pagination">
          <button
            className="meeting-note-page__pagination-nav"
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          >
            <Icon name="arrow-left" className="meeting-note-page__pagination-icon" />
            <span>Trước</span>
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              className={`meeting-note-page__pagination-page${page === safePage ? " meeting-note-page__pagination-page--active" : ""}`}
              type="button"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            className="meeting-note-page__pagination-nav"
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          >
            <span>Sau</span>
            <Icon name="chevron-right" className="meeting-note-page__pagination-icon" />
          </button>
        </div>

        <div className="meeting-note-page__total">Tổng: {filteredNotes.length} mục</div>
      </div>
    </main>
  );
}
