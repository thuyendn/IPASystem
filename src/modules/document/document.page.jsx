import React, { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../../shared/components/Icon";
import { DocumentDetailView } from "./document-detail.view";

const DELEGATION_ALL = "Tất cả đoàn";
const MEETING_ALL = "Buổi làm việc";

const DOCUMENTS = [
  {
    id: "TL-2025-001",
    title: "Báo cáo nghiên cứu khả thi KCN Quang Minh",
    size: "15.0 MB",
    description: "Báo cáo chi tiết về dự án đầu tư KCN Quang Minh quy mô 500ha",
    delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
    delegationCode: "[DN-IPA-IN-2026-001]",
    meeting: "Họp thảo luận kế hoạch đầu tư",
    meetingDate: "03/01/2025",
    uploader: "Nguyễn Văn A",
    updatedAt: "03/01/2025 10:30:00",
    updatedDateCompact: "03/01/2025 10:30",
    fileName: "bao-cao-nghien-cuu-kha-thi-kcn-quang-minh.doc",
    fileType: "DOC",
    previewTitle: "BÁO CÁO NGHIÊN CỨU KHẢ THI KCN QUANG MINH",
    previewSubtitle: "Tập đoàn ABC - khảo sát đầu tư KCN",
    previewMeeting: "Họp thảo luận kế hoạch đầu tư",
    previewSections: [
      {
        title: "I. TỔNG QUAN DỰ ÁN",
        lines: [
          "Báo cáo tổng hợp hiện trạng, đề xuất hạ tầng kỹ thuật, kế hoạch thu hút ngành nghề ưu tiên và nhu cầu đầu tư cho KCN Quang Minh.",
        ],
      },
      {
        title: "II. DANH MỤC HẠ TẦNG",
        lines: [
          "Khu đất dự kiến 500ha, ưu tiên hạ tầng điện, nước, logistics và không gian nhà xưởng thông minh.",
        ],
      },
    ],
    versions: [
      {
        id: "v1",
        label: "v1",
        current: true,
        fileName: "bao-cao-nghien-cuu-kha-thi-kcn-quang-minh.doc",
        fileMeta: "DOC • 15.0 MB",
        uploader: "Nguyễn Văn A",
        uploadedAt: "03/01/2025 10:30",
        note: "Bản hoàn chỉnh gửi sau buổi họp",
      },
    ],
  },
  {
    id: "TL-2025-002",
    title: "Biên bản buổi làm việc với Samsung Electronics",
    size: "2.5 MB",
    description: "Tổng hợp kết luận và danh sách đầu việc follow-up sau buổi họp",
    delegation: "Samsung Electronics - Mở rộng nhà máy sản xuất",
    delegationCode: "[DN-IPA-IN-2026-002]",
    meeting: "Buổi làm việc tại Sở KH&ĐT",
    meetingDate: "15/02/2026",
    uploader: "Trần Đức Anh",
    updatedAt: "15/02/2026 21:30:00",
    updatedDateCompact: "15/02/2026 21:30",
    fileName: "bien-ban-samsung-v2.pdf",
    fileType: "PDF",
    previewTitle: "BIÊN BẢN BUỔI LÀM VIỆC VỚI SAMSUNG ELECTRONICS",
    previewSubtitle: "Samsung Electronics - Mở rộng nhà máy sản xuất",
    previewMeeting: "Buổi làm việc tại Sở KH&ĐT",
    previewSections: [
      {
        title: "I. THÔNG TIN CHUNG",
        lines: [
          "Buổi làm việc tập trung vào tiến độ mở rộng nhà máy, nhu cầu hạ tầng và lịch trình khảo sát thực địa.",
        ],
      },
      {
        title: "II. KẾT LUẬN",
        lines: [
          "Thống nhất đầu mối phối hợp giữa IPA, Sở KH&ĐT và đại diện Samsung cho giai đoạn tiếp theo.",
        ],
      },
    ],
    versions: [
      {
        id: "v2",
        label: "v2",
        current: true,
        fileName: "bien-ban-samsung-v2.pdf",
        fileMeta: "PDF • 2.5 MB",
        uploader: "Trần Đức Anh",
        uploadedAt: "15/02/2026 21:30",
        note: "Đã cập nhật kết luận cuối cùng",
      },
      {
        id: "v1",
        label: "v1",
        current: false,
        fileName: "bien-ban-samsung-v1.pdf",
        fileMeta: "PDF • 2.1 MB",
        uploader: "Trần Đức Anh",
        uploadedAt: "15/02/2026 18:10",
        note: "Bản nháp ban đầu",
      },
    ],
  },
  {
    id: "TL-2025-003",
    title: "Tài liệu khảo sát nhà máy Toyota Motor",
    size: "8.2 MB",
    description: "Bộ tài liệu phục vụ khảo sát dây chuyền và trao đổi về sản xuất xe điện",
    delegation: "Toyota Motor - Khảo sát nhà máy sản xuất xe điện",
    delegationCode: "[DN-IPA-IN-2025-089]",
    meeting: "Khảo sát nhà máy sản xuất",
    meetingDate: "12/12/2025",
    uploader: "Lê Hoàng Nam",
    updatedAt: "12/12/2025 16:15:00",
    updatedDateCompact: "12/12/2025 16:15",
    fileName: "tai-lieu-khao-sat-toyota.pptx",
    fileType: "PPTX",
    previewTitle: "TÀI LIỆU KHẢO SÁT NHÀ MÁY TOYOTA MOTOR",
    previewSubtitle: "Toyota Motor - Khảo sát nhà máy sản xuất xe điện",
    previewMeeting: "Khảo sát nhà máy sản xuất",
    previewSections: [
      {
        title: "I. MỤC TIÊU KHẢO SÁT",
        lines: [
          "Đánh giá hạ tầng tiếp nhận đoàn, khu vực khảo sát, năng lực chuỗi cung ứng và nhu cầu hỗ trợ thủ tục đầu tư.",
        ],
      },
    ],
    versions: [
      {
        id: "v1",
        label: "v1",
        current: true,
        fileName: "tai-lieu-khao-sat-toyota.pptx",
        fileMeta: "PPTX • 8.2 MB",
        uploader: "Lê Hoàng Nam",
        uploadedAt: "12/12/2025 16:15",
        note: "Bộ slide chuẩn bị cho đoàn Toyota",
      },
    ],
  },
  {
    id: "TL-2025-004",
    title: "Biên bản ghi nhớ làm việc với Airbus",
    size: "1.8 MB",
    description: "Biên bản ghi nhớ về định hướng hợp tác logistics hàng không",
    delegation: "Airbus - Khảo sát hợp tác phát triển logistics hàng không",
    delegationCode: "[DN-IPA-IN-2026-007]",
    meeting: "Ký kết biên bản ghi nhớ",
    meetingDate: "20/03/2026",
    uploader: "Phạm Quang Huy",
    updatedAt: "20/03/2026 14:10:00",
    updatedDateCompact: "20/03/2026 14:10",
    fileName: "mou-airbus.pdf",
    fileType: "PDF",
    previewTitle: "BIÊN BẢN GHI NHỚ LÀM VIỆC VỚI AIRBUS",
    previewSubtitle: "Airbus - Khảo sát hợp tác phát triển logistics hàng không",
    previewMeeting: "Ký kết biên bản ghi nhớ",
    previewSections: [
      {
        title: "I. PHẠM VI HỢP TÁC",
        lines: [
          "Hai bên thống nhất khung nội dung hợp tác ban đầu về hạ tầng, logistics và chuỗi hỗ trợ kỹ thuật hàng không.",
        ],
      },
    ],
    versions: [
      {
        id: "v1",
        label: "v1",
        current: true,
        fileName: "mou-airbus.pdf",
        fileMeta: "PDF • 1.8 MB",
        uploader: "Phạm Quang Huy",
        uploadedAt: "20/03/2026 14:10",
        note: "Bản ký chính thức",
      },
    ],
  },
];

const DOCUMENT_LIBRARY = Array.from({ length: 6 }, (_, batchIndex) =>
  DOCUMENTS.map((item, itemIndex) => ({
    ...item,
    id: `${item.id}-${batchIndex + 1}`,
    updatedAt: item.updatedAt,
    updatedDateCompact: item.updatedDateCompact,
    title: batchIndex === 0 ? item.title : `${item.title} - đợt ${batchIndex + 1}`,
    fileName: batchIndex === 0 ? item.fileName : `${item.fileName.replace(".", `-${batchIndex + 1}.`)}`,
    versions: item.versions.map((version) => ({
      ...version,
      id: `${version.id}-${batchIndex + 1}-${itemIndex + 1}`,
    })),
  }))
).flat();

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function DocumentCombobox({ value, options, placeholder, onChange, className = "" }) {
  const [open, setOpen] = useState(false);
  const comboboxRef = useRef(null);

  const filteredOptions = useMemo(() => {
    const normalizedValue = normalizeText(value);

    if (!normalizedValue) {
      return options;
    }

    return options.filter((option) => normalizeText(option).includes(normalizedValue));
  }, [options, value]);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (comboboxRef.current && !comboboxRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleOutsideClick);
      return () => document.removeEventListener("mousedown", handleOutsideClick);
    }
  }, [open]);

  return (
    <div className={`document-combobox ${className}`.trim()} ref={comboboxRef}>
      <div className="document-combobox__field">
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
        />
        <button
          className="document-combobox__toggle"
          type="button"
          aria-label="Mở danh sách"
          onClick={() => setOpen((current) => !current)}
        >
          <Icon name="chevron-down" className="document-combobox__icon" />
        </button>
      </div>

      {open ? (
        <div className="document-combobox__menu">
          {filteredOptions.length ? (
            filteredOptions.map((option) => (
              <button
                key={option}
                className={`document-combobox__option${option === value ? " document-combobox__option--active" : ""}`}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
              >
                {option}
              </button>
            ))
          ) : (
            <div className="document-combobox__empty">Không có dữ liệu phù hợp</div>
          )}
        </div>
      ) : null}
    </div>
  );
}

function DocumentRow({ item, onView }) {
  return (
    <tr>
      <td>
        <div className="document-table__title-block">
          <div className="document-table__title">{item.title}</div>
          <div className="document-table__meta">
            {item.id} • {item.size}
          </div>
          <div className="document-table__desc">{item.description}</div>
        </div>
      </td>
      <td>
        <div className="document-table__delegation-block">
          <div className="document-table__delegation">{item.delegation}</div>
          <div className="document-table__meeting">{item.meeting}</div>
        </div>
      </td>
      <td>
        <div className="document-table__inline-meta">
          <Icon name="user-round" className="document-table__meta-icon" />
          <span>{item.uploader}</span>
        </div>
      </td>
      <td>
        <div className="document-table__inline-meta">
          <Icon name="calendar" className="document-table__meta-icon" />
          <span>{item.updatedDateCompact.split(" ")[0]}</span>
        </div>
      </td>
      <td className="document-table__actions-cell">
        <div className="document-table__actions">
          <button className="document-table__action-button" type="button" aria-label={`Xem tài liệu ${item.id}`} onClick={() => onView(item)}>
            <Icon name="eye" className="document-table__action-icon" />
          </button>
          <button className="document-table__action-button" type="button" aria-label={`Chỉnh sửa tài liệu ${item.id}`}>
            <Icon name="edit-2" className="document-table__action-icon" />
          </button>
          <button className="document-table__action-button" type="button" aria-label={`Tải xuống tài liệu ${item.id}`}>
            <Icon name="download" className="document-table__action-icon" />
          </button>
          <button className="document-table__action-button" type="button" aria-label={`Xóa tài liệu ${item.id}`}>
            <Icon name="trash-2" className="document-table__action-icon" />
          </button>
        </div>
      </td>
    </tr>
  );
}

function DocumentVersionCard({ version }) {
  return (
    <article className={`document-viewer-side-card${version.current ? " document-viewer-side-card--current" : ""}`}>
      <div className="document-viewer-side-card__top">
        <div className="document-viewer-side-card__version-row">
          <span className={`document-viewer-side-card__version${version.current ? " document-viewer-side-card__version--current" : ""}`}>{version.label}</span>
          {version.current ? <span className="document-viewer-side-card__badge">Hiện hành</span> : null}
        </div>
      </div>

      <div className="document-viewer-side-card__file">
        <div className="document-viewer-side-card__file-icon">
          <Icon name="note" className="document-viewer-side-card__file-icon-svg" />
        </div>
        <div>
          <strong>{version.fileName}</strong>
          <small>{version.fileMeta}</small>
        </div>
      </div>

      <div className="document-viewer-side-card__meta">
        <span>
          <Icon name="user-round" className="document-viewer-side-card__meta-icon" />
          {version.uploader}
        </span>
        <span>
          <Icon name="clock" className="document-viewer-side-card__meta-icon" />
          {version.uploadedAt}
        </span>
      </div>

      <div className="document-viewer-side-card__note">{version.note}</div>

      <div className="document-viewer-side-card__actions">
        {!version.current ? (
          <button className="document-viewer-side-card__action" type="button">
            <Icon name="eye" className="document-viewer-side-card__action-icon" />
            <span>Xem</span>
          </button>
        ) : null}
        <button className="document-viewer-side-card__action" type="button">
          <Icon name="download" className="document-viewer-side-card__action-icon" />
          <span>Tải</span>
        </button>
      </div>
    </article>
  );
}

function DocumentInfoPanel({ item }) {
  const infoRows = [
    { icon: "note", label: "Tên tệp", value: item.fileName },
    { icon: "download", label: "Kích thước", value: item.size },
    { icon: "user-round", label: "Người tải lên", value: item.uploader },
    { icon: "clock", label: "Thời gian tải lên", value: item.updatedAt },
    { icon: "edit-2", label: "Mô tả", value: item.description, muted: true },
    { icon: "calendar", label: "Buổi làm việc", value: item.meeting, subValue: item.meetingDate },
    { icon: "briefcase", label: "Thuộc đoàn", value: item.delegation, subValue: item.delegationCode },
    { icon: "copy", label: "Phiên bản", value: `Tổng cộng ${item.versions.length} phiên bản` },
  ];

  return (
    <div className="document-viewer-info-list">
      {infoRows.map((row) => (
        <div key={row.label} className="document-viewer-info-item">
          <Icon name={row.icon} className="document-viewer-info-item__icon" />
          <div>
            <span>{row.label}</span>
            <strong className={row.muted ? "document-viewer-info-item__muted" : ""}>{row.value}</strong>
            {row.subValue ? <small>{row.subValue}</small> : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function DocumentViewer({ item, activeTab, onTabChange, onClose }) {
  return (
    <main className="document-viewer-page">
      <header className="document-viewer-toolbar">
        <div className="document-viewer-toolbar__title">
          <div className="document-viewer-toolbar__file-type">
            <Icon name="note" className="document-viewer-toolbar__file-type-icon" />
            <span>{item.fileType}</span>
          </div>
          <h1>{item.title}</h1>
        </div>

        <div className="document-viewer-toolbar__actions">
          <button className="document-viewer-toolbar__danger" type="button">Xóa</button>
          <button className="document-viewer-toolbar__outline" type="button">
            <Icon name="download" className="document-viewer-toolbar__icon" />
            <span>Tải xuống</span>
          </button>
          <button className="document-viewer-toolbar__icon-button" type="button" aria-label="Đóng" onClick={onClose}>
            <Icon name="x" className="document-viewer-toolbar__icon" />
          </button>
        </div>
      </header>

      <div className="document-viewer-body">
        <section className="document-viewer-preview">
          <article className="document-viewer-sheet">
            <div className="document-viewer-sheet__hero">
              <h2>{item.previewTitle}</h2>
              <p>{item.previewSubtitle}</p>
              <p>{item.previewMeeting}</p>
            </div>

            <div className="document-viewer-sheet__content">
              {item.previewSections.map((section) => (
                <section key={section.title} className="document-viewer-sheet__section">
                  <h3>{section.title}</h3>
                  {section.lines.map((line, index) => (
                    <p key={`${section.title}-${index}`}>{line || "\u00a0"}</p>
                  ))}
                </section>
              ))}
            </div>
          </article>
        </section>

        <aside className="document-viewer-side">
          <div className="document-viewer-side__tabs" role="tablist" aria-label="Chi tiết tài liệu">
            <button className={`document-viewer-side__tab${activeTab === "versions" ? " document-viewer-side__tab--active" : ""}`} type="button" onClick={() => onTabChange("versions")}>
              Phiên bản
            </button>
            <button className={`document-viewer-side__tab${activeTab === "info" ? " document-viewer-side__tab--active" : ""}`} type="button" onClick={() => onTabChange("info")}>
              Thông tin chung
            </button>
          </div>

          <div className="document-viewer-side__content">
            {activeTab === "versions" ? item.versions.map((version) => <DocumentVersionCard key={version.id} version={version} />) : null}
            {activeTab === "info" ? <DocumentInfoPanel item={item} /> : null}
          </div>
        </aside>
      </div>
    </main>
  );
}

export function DocumentPage() {
  const [delegationFilter, setDelegationFilter] = useState(DELEGATION_ALL);
  const [meetingFilter, setMeetingFilter] = useState(MEETING_ALL);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [viewerTab, setViewerTab] = useState("versions");
  const pageSize = 8;

  const delegationOptions = useMemo(
    () => [DELEGATION_ALL, ...new Set(DOCUMENT_LIBRARY.map((item) => item.delegation))],
    []
  );
  const meetingOptions = useMemo(
    () => [MEETING_ALL, ...new Set(DOCUMENT_LIBRARY.map((item) => item.meeting))],
    []
  );

  const filteredDocuments = useMemo(() => {
    const normalizedDelegation = normalizeText(delegationFilter);
    const normalizedMeeting = normalizeText(meetingFilter);
    const matchAllDelegations = !normalizedDelegation || normalizedDelegation === normalizeText(DELEGATION_ALL);
    const matchAllMeetings = !normalizedMeeting || normalizedMeeting === normalizeText(MEETING_ALL);

    return DOCUMENT_LIBRARY.filter((item) => {
      const matchesDelegation =
        matchAllDelegations ||
        normalizeText(item.delegation).includes(normalizedDelegation) ||
        normalizeText(item.delegationCode).includes(normalizedDelegation);
      const matchesMeeting =
        matchAllMeetings || normalizeText(item.meeting).includes(normalizedMeeting);

      return matchesDelegation && matchesMeeting;
    });
  }, [delegationFilter, meetingFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDocuments.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedDocuments = filteredDocuments.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleOpenDocument = (item) => {
    setSelectedDocument(item);
    setViewerTab("versions");
  };

  if (selectedDocument) {
    return <DocumentDetailView item={selectedDocument} activeTab={viewerTab} onTabChange={setViewerTab} onClose={() => setSelectedDocument(null)} />;
  }

  return (
    <main className="document-page">
      <section className="document-page__header">
        <div className="document-page__title-wrap">
          <h1>Tài liệu</h1>
          <p>Lưu trữ và chia sẻ tài liệu liên quan đến đoàn, buổi làm việc và đối tác</p>
        </div>

      </section>

      <section className="document-filters">
        <div className="document-filters__label">
          <Icon name="filter" className="document-filters__label-icon" />
          <span>Lọc:</span>
        </div>

        <DocumentCombobox
          value={delegationFilter}
          options={delegationOptions}
          placeholder={DELEGATION_ALL}
          onChange={(value) => {
            setDelegationFilter(value);
            setCurrentPage(1);
          }}
          className="document-combobox--delegation"
        />

        <DocumentCombobox
          value={meetingFilter}
          options={meetingOptions}
          placeholder={MEETING_ALL}
          onChange={(value) => {
            setMeetingFilter(value);
            setCurrentPage(1);
          }}
          className="document-combobox--meeting"
        />
      </section>

      <section className="document-table-wrap">
        <table className="document-table">
          <thead>
            <tr>
              <th>Tên tài liệu</th>
              <th>Đoàn làm việc</th>
              <th>Người tải</th>
              <th>Cập nhật</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {pagedDocuments.map((item) => (
              <DocumentRow key={item.id} item={item} onView={handleOpenDocument} />
            ))}
          </tbody>
        </table>
      </section>

      <div className="document-pagination">
        <button
          className="document-pagination__nav"
          type="button"
          disabled={safePage === 1}
          onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
        >
          <Icon name="arrow-left" className="document-pagination__icon" />
          <span>Trước</span>
        </button>

        <div className="document-pagination__pages">
          {Array.from({ length: Math.min(totalPages, 3) }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              className={`document-pagination__page${page === safePage ? " document-pagination__page--active" : ""}`}
              type="button"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          className="document-pagination__nav"
          type="button"
          disabled={safePage === totalPages}
          onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
        >
          <span>Sau</span>
          <Icon name="chevron-right" className="document-pagination__icon" />
        </button>
      </div>
    </main>
  );
}
