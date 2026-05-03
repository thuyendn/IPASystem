import React, { useMemo, useState } from "react";
import { Icon } from "../../shared/components/Icon";
import { ActionItemDetailScreen } from "./action-item-detail.view";

const FILTERS = {
  delegation: ["Tất cả đoàn", "Tập đoàn ABC", "Samsung Electronics", "Đoàn Đài Loan", "Liên đoàn EU"],
  owner: ["Tất cả người phụ trách", "Nguyễn Văn A", "Lê Văn C", "Phạm Thị D", "Hoàng Văn E"],
  status: ["Tất cả trạng thái", "Đang thực hiện", "Chưa thực hiện", "Hoàn thành", "Đã hủy"],
  priority: ["Tất cả độ ưu tiên", "Khẩn cấp", "Cao", "Bình thường", "Thấp"],
  pageSize: [5, 10, 15],
};

const PRIORITY_META = {
  "Khẩn cấp": "action-item-badge--priority-urgent",
  Cao: "action-item-badge--priority-high",
  "Bình thường": "action-item-badge--priority-normal",
  Thấp: "action-item-badge--priority-low",
};

const STATUS_META = {
  "Đang thực hiện": "action-item-badge--status-active",
  "Chưa thực hiện": "action-item-badge--status-pending",
  "Hoàn thành": "action-item-badge--status-done",
  "Đã hủy": "action-item-badge--status-cancelled",
};

const ACTION_ITEMS = [
  {
    id: 1,
    title: "Lập báo cáo nghiên cứu khả thi dự án KCN Quang Minh",
    subtitle: "Họp thảo luận kế hoạch đầu tư",
    delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
    priority: "Cao",
    status: "Đang thực hiện",
    owner: "Nguyễn Văn A",
    dueDate: "15/02/2025",
    overdue: true,
    description:
      "Phối hợp với Tập đoàn ABC lập báo cáo nghiên cứu khả thi chi tiết cho dự án đầu tư KCN Quang Minh, quy mô 500ha.",
    meetingTitle: "Họp thảo luận kế hoạch đầu tư",
    department: "Sở KH&ĐT",
    mainOwnerEmail: "nguyenvana@example.com",
    assigner: "Nguyễn Thị C",
    assignedDate: "30/12/2024",
    updatedAt: "21:30 03/01/2025",
    comments: [
      {
        id: "c-1",
        author: "Nguyễn Văn A",
        time: "16:00 03/01/2025",
        body: "Đã liên hệ với Tập đoàn ABC và họ đồng ý cung cấp tài liệu cần thiết vào tuần tới.",
        replies: [],
      },
      {
        id: "c-2",
        author: "Trần Thị B",
        time: "17:30 03/01/2025",
        body: "@Nguyễn Văn A Tốt lắm! Nhớ cập nhật tiến độ vào báo cáo tuần sau nhé.",
        replies: [
          {
            id: "c-2-r-1",
            author: "Nguyễn Văn A",
            time: "21:15 03/01/2025",
            body: "Có thể cho mình xin template báo cáo nghiên cứu khả thi không? Cảm ơn!",
          },
        ],
      },
    ],
    history: [
      {
        id: "h-1",
        author: "Nguyễn Văn A",
        time: "21:30 03/01/2025",
        label: "Trạng thái",
        before: "Chưa thực hiện",
        after: "Đang thực hiện",
      },
      {
        id: "h-2",
        author: "Nguyễn Văn B",
        time: "21:30 03/01/2025",
        label: "Mô tả",
        before:
          "Chuẩn bị tài liệu giới thiệu môi trường đầu tư của dự án để gửi cho đối tác sau buổi làm việc. Nội dung bao gồm tổng quan chính sách ưu đãi, hạ tầng khu công nghiệp và đầu mối liên hệ hỗ trợ.",
        after:
          "Chuẩn bị và hoàn thiện bộ tài liệu giới thiệu môi trường đầu tư để gửi cho đối tác FPT. Nội dung bao gồm: chính sách ưu đãi đầu tư hiện hành, thông tin quy hoạch khu công nghiệp trọng điểm, hạ tầng kỹ thuật và danh sách đầu mối liên hệ hỗ trợ triển khai dự án. Bổ sung bản tiếng Anh theo yêu cầu của đối tác.",
      },
    ],
  },
  {
    id: 2,
    title: "Hoàn thiện quy hoạch chi tiết 1/500",
    subtitle: "Họp thảo luận kế hoạch đầu tư",
    delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
    priority: "Cao",
    status: "Chưa thực hiện",
    owner: "Lê Văn C",
    dueDate: "28/02/2025",
    overdue: true,
    description:
      "Rà soát hồ sơ quy hoạch và hoàn thiện hồ sơ trình phê duyệt tỷ lệ 1/500 cho khu công nghiệp dự kiến đầu tư.",
    meetingTitle: "Họp thảo luận kế hoạch đầu tư",
    department: "Sở Xây dựng",
    mainOwnerEmail: "levanc@example.com",
    assigner: "Nguyễn Thị C",
    assignedDate: "02/01/2025",
    updatedAt: "09:15 04/01/2025",
    comments: [
      {
        id: "c-3",
        author: "Lê Văn C",
        time: "09:15 04/01/2025",
        body: "Đang tổng hợp bản đồ hiện trạng và sẽ gửi lại phương án điều chỉnh vào chiều mai.",
        replies: [],
      },
    ],
    history: [
      {
        id: "h-3",
        author: "Nguyễn Thị C",
        time: "08:00 02/01/2025",
        label: "Tạo đầu việc",
        before: "",
        after: "Khởi tạo đầu việc và giao cho Lê Văn C phụ trách.",
      },
    ],
  },
  {
    id: 3,
    title: "Hoàn tất thủ tục cho thuê đất",
    subtitle: "Họp thảo luận kế hoạch đầu tư",
    delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
    priority: "Bình thường",
    status: "Chưa thực hiện",
    owner: "Phạm Thị D",
    dueDate: "31/03/2025",
    overdue: true,
    description:
      "Chuẩn bị đầy đủ hồ sơ pháp lý và các phụ lục phục vụ quy trình cho thuê đất theo quy định hiện hành.",
    meetingTitle: "Họp thảo luận kế hoạch đầu tư",
    department: "Sở Tài nguyên và Môi trường",
    mainOwnerEmail: "phamthid@example.com",
    assigner: "Nguyễn Thị C",
    assignedDate: "03/01/2025",
    updatedAt: "10:30 05/01/2025",
    comments: [],
    history: [],
  },
  {
    id: 4,
    title: "Hoàn tất thủ tục cấp phép mở rộng",
    subtitle: "Hội nghị đầu tư mở rộng nhà máy",
    delegation: "Samsung Electronics - Hội nghị đầu tư",
    priority: "Khẩn cấp",
    status: "Đang thực hiện",
    owner: "Nguyễn Văn A",
    dueDate: "31/01/2025",
    overdue: true,
    description:
      "Điều phối các sở ngành để hoàn tất bộ hồ sơ cấp phép mở rộng nhà máy trước thời hạn cam kết với doanh nghiệp.",
    meetingTitle: "Hội nghị đầu tư mở rộng nhà máy",
    department: "Sở KH&ĐT",
    mainOwnerEmail: "nguyenvana@example.com",
    assigner: "Hoàng Minh T",
    assignedDate: "28/12/2024",
    updatedAt: "08:30 06/01/2025",
    comments: [],
    history: [],
  },
  {
    id: 5,
    title: "Tổ chức hội nghị kết nối nhà cung ứng",
    subtitle: "Hội nghị đầu tư mở rộng nhà máy",
    delegation: "Samsung Electronics - Hội nghị đầu tư",
    priority: "Bình thường",
    status: "Chưa thực hiện",
    owner: "Hoàng Văn E",
    dueDate: "31/03/2025",
    overdue: true,
    description:
      "Lập danh sách doanh nghiệp phụ trợ tiềm năng và chuẩn bị kế hoạch tổ chức hội nghị kết nối cung ứng.",
    meetingTitle: "Hội nghị đầu tư mở rộng nhà máy",
    department: "Sở Công Thương",
    mainOwnerEmail: "hoangvane@example.com",
    assigner: "Hoàng Minh T",
    assignedDate: "04/01/2025",
    updatedAt: "15:45 07/01/2025",
    comments: [],
    history: [],
  },
];

function ActionItemTableRow({ item, onOpen }) {
  return (
    <tr className="action-item-table__row">
      <td className="action-item-table__index">{item.id}</td>
      <td>
        <button className="action-item-table__open" type="button" onClick={() => onOpen(item)}>
          <div className="action-item-table__title-block">
            <div className="action-item-table__title">{item.title}</div>
            <div className="action-item-table__subtitle">{item.subtitle}</div>
          </div>
        </button>
      </td>
      <td className="action-item-table__delegation">{item.delegation}</td>
      <td>
        <span className={`action-item-badge ${PRIORITY_META[item.priority]}`}>{item.priority}</span>
      </td>
      <td>
        <span className={`action-item-badge ${STATUS_META[item.status]}`}>{item.status}</span>
      </td>
      <td>
        <div className="action-item-owner">
          <Icon name="user-round" className="action-item-owner__icon" />
          <span>{item.owner}</span>
        </div>
      </td>
      <td>
        <div className={`action-item-deadline${item.overdue ? " action-item-deadline--alert" : ""}`}>
          {item.overdue ? <Icon name="alert-circle" className="action-item-deadline__icon" /> : null}
          <span>{item.dueDate}</span>
        </div>
      </td>
      <td className="action-item-table__action">
        <button className="action-item-table__action-button" type="button" aria-label={`Xem đầu việc ${item.id}`} onClick={() => onOpen(item)}>
          <Icon name="chevron-right" className="action-item-table__action-icon" />
        </button>
      </td>
    </tr>
  );
}

function ActionItemComment({ comment, nested = false }) {
  return (
    <div className={`action-item-comment${nested ? " action-item-comment--nested" : ""}`}>
      <div className="action-item-comment__avatar">
        <Icon name="user-round" className="action-item-comment__avatar-icon" />
      </div>
      <div className="action-item-comment__body">
        <div className="action-item-comment__meta">
          <strong>{comment.author}</strong>
          <span>{comment.time}</span>
        </div>
        <p>{comment.body}</p>
        {!nested ? (
          <button className="action-item-comment__reply" type="button">
            <Icon name="arrow-left" className="action-item-comment__reply-icon" />
            <span>Trả lời</span>
          </button>
        ) : null}
        {comment.replies?.length ? (
          <div className="action-item-comment__replies">
            {comment.replies.map((reply) => (
              <ActionItemComment key={reply.id} comment={reply} nested />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ActionItemHistoryEntry({ entry, isLast }) {
  return (
    <div className="action-item-history-entry">
      <div className="action-item-history-entry__line">
        <span className="action-item-history-entry__dot">
          <Icon name="refresh-cw" className="action-item-history-entry__dot-icon" />
        </span>
        {!isLast ? <span className="action-item-history-entry__connector" /> : null}
      </div>
      <div className="action-item-history-entry__content">
        <div className="action-item-history-entry__meta">
          <strong>{entry.author}</strong>
          <span>{entry.time}</span>
        </div>
        <div className="action-item-history-entry__card">
          <span className="action-item-history-entry__label">{entry.label}</span>
          {entry.before ? (
            <div className="action-item-history-entry__diff">
              <p className="action-item-history-entry__before">{entry.before}</p>
              <p className="action-item-history-entry__after">{entry.after}</p>
            </div>
          ) : (
            <p className="action-item-history-entry__single">{entry.after}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function ActionItemDetailView({ item, onBack }) {
  return (
    <main className="action-item-page action-item-page--detail">
      <section className="action-item-detail-header">
        <div className="action-item-detail-header__top">
          <h1>{item.title}</h1>
          <div className="action-item-detail-header__actions">
            <button className="action-item-detail-secondary" type="button" onClick={onBack}>
              <Icon name="arrow-left" className="action-item-detail-secondary__icon" />
              <span>Quay lại</span>
            </button>
            <button className="action-item-detail-primary" type="button">
              <Icon name="edit-2" className="action-item-detail-primary__icon" />
              <span>Chỉnh sửa</span>
            </button>
          </div>
        </div>

        <div className="action-item-detail-summary">
          <span>Trạng thái:</span>
          <span className={`action-item-badge ${item.overdue ? "action-item-badge--overdue" : STATUS_META[item.status]}`}>
            {item.overdue ? "Quá hạn" : item.status}
          </span>
          <span className="action-item-detail-summary__label">Độ ưu tiên:</span>
          <span className={`action-item-badge ${PRIORITY_META[item.priority]}`}>{item.priority}</span>
        </div>
      </section>

      <section className="action-item-detail-layout">
        <div className="action-item-detail-main">
          <section className="action-item-detail-card">
            <div className="action-item-detail-card__title">
              <Icon name="note" className="action-item-detail-card__icon" />
              <h2>Mô tả đầu việc</h2>
            </div>
            <p className="action-item-detail-card__text">{item.description}</p>
          </section>

          <section className="action-item-detail-card">
            <div className="action-item-detail-card__title">
              <Icon name="briefcase" className="action-item-detail-card__icon" />
              <h2>Thông tin liên quan</h2>
            </div>
            <div className="action-item-detail-info-grid">
              <div className="action-item-detail-field">
                <span>Đoàn:</span>
                <strong className="action-item-detail-field__link">{item.delegation}</strong>
              </div>
              <div className="action-item-detail-field">
                <span>Buổi làm việc:</span>
                <strong>{item.meetingTitle}</strong>
              </div>
              <div className="action-item-detail-field action-item-detail-field--full">
                <span>Đơn vị phụ trách:</span>
                <strong>{item.department}</strong>
              </div>
            </div>
          </section>

          <section className="action-item-detail-card action-item-detail-card--comments">
            <div className="action-item-detail-card__header-row">
              <div className="action-item-detail-card__title">
                <Icon name="mail" className="action-item-detail-card__icon" />
                <h2>{`Trao đổi / Bình luận (${item.comments.length + item.comments.reduce((total, comment) => total + (comment.replies?.length || 0), 0)})`}</h2>
              </div>
            </div>

            <div className="action-item-comment-editor">
              <div className="action-item-comment-editor__avatar">
                <Icon name="user-round" className="action-item-comment-editor__avatar-icon" />
              </div>
              <div className="action-item-comment-editor__body">
                <textarea placeholder="Nhập bình luận, câu hỏi hoặc cập nhật tiến độ... (Sử dụng @ để mention người khác)" />
                <button className="action-item-comment-editor__submit" type="button">
                  <Icon name="send" className="action-item-comment-editor__submit-icon" />
                  <span>Gửi bình luận</span>
                </button>
              </div>
            </div>

            <div className="action-item-comments-list">
              {item.comments.map((comment) => (
                <ActionItemComment key={comment.id} comment={comment} />
              ))}
            </div>
          </section>

          <section className="action-item-detail-card">
            <div className="action-item-detail-card__header-row">
              <div className="action-item-detail-card__title">
                <Icon name="refresh-cw" className="action-item-detail-card__icon" />
                <h2>Lịch sử thay đổi</h2>
              </div>
            </div>

            <div className="action-item-history-list">
              {item.history.map((entry, index) => (
                <ActionItemHistoryEntry key={entry.id} entry={entry} isLast={index === item.history.length - 1} />
              ))}
            </div>
          </section>
        </div>

        <aside className="action-item-detail-sidebar">
          <section className="action-item-detail-card action-item-detail-card--sidebar">
            <h2>Thông tin</h2>
            <div className="action-item-sidebar-list">
              <div className="action-item-sidebar-item">
                <div className="action-item-sidebar-item__label">
                  <Icon name="user-round" className="action-item-sidebar-item__icon" />
                  <span>Người phụ trách chính</span>
                </div>
                <strong>{item.owner}</strong>
                <small>{item.mainOwnerEmail}</small>
              </div>
              <div className="action-item-sidebar-item">
                <div className="action-item-sidebar-item__label">
                  <Icon name="calendar" className="action-item-sidebar-item__icon" />
                  <span>Ngày hết hạn</span>
                </div>
                <strong className="action-item-sidebar-item__danger">{item.dueDate}</strong>
              </div>
              <div className="action-item-sidebar-item">
                <div className="action-item-sidebar-item__label">
                  <Icon name="user-round" className="action-item-sidebar-item__icon" />
                  <span>Người giao việc</span>
                </div>
                <strong>{item.assigner}</strong>
              </div>
              <div className="action-item-sidebar-item">
                <div className="action-item-sidebar-item__label">
                  <Icon name="clock" className="action-item-sidebar-item__icon" />
                  <span>Ngày giao việc</span>
                </div>
                <strong>{item.assignedDate}</strong>
              </div>
              <div className="action-item-sidebar-item">
                <div className="action-item-sidebar-item__label">
                  <Icon name="clock" className="action-item-sidebar-item__icon" />
                  <span>Cập nhật gần nhất</span>
                </div>
                <strong>{item.updatedAt}</strong>
              </div>
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

export function ActionItemPage() {
  const [delegationFilter, setDelegationFilter] = useState(FILTERS.delegation[0]);
  const [ownerFilter, setOwnerFilter] = useState(FILTERS.owner[0]);
  const [statusFilter, setStatusFilter] = useState(FILTERS.status[0]);
  const [priorityFilter, setPriorityFilter] = useState(FILTERS.priority[0]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    return ACTION_ITEMS.filter((item) => {
      const matchesDelegation = delegationFilter === FILTERS.delegation[0] || item.delegation.includes(delegationFilter);
      const matchesOwner = ownerFilter === FILTERS.owner[0] || item.owner === ownerFilter;
      const matchesStatus = statusFilter === FILTERS.status[0] || item.status === statusFilter;
      const matchesPriority = priorityFilter === FILTERS.priority[0] || item.priority === priorityFilter;

      return matchesDelegation && matchesOwner && matchesStatus && matchesPriority;
    });
  }, [delegationFilter, ownerFilter, statusFilter, priorityFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const visibleItems = filteredItems.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetPage = () => setCurrentPage(1);

  if (selectedItem) {
    return <ActionItemDetailScreen item={selectedItem} onBack={() => setSelectedItem(null)} />;
  }

  return (
    <main className="action-item-page">
      <section className="action-item-page__header">
        <div className="action-item-page__title-wrap">
          <h1>Đầu việc</h1>
          <p>Theo dõi và quản lý các đầu việc phát sinh từ các buổi làm việc</p>
        </div>

        <div className="action-item-filters">
          <div className="action-item-filters__label">
            <Icon name="filter" className="action-item-filters__label-icon" />
            <span>Lọc:</span>
          </div>

          <label className="action-item-filter">
            <select value={delegationFilter} onChange={(event) => { setDelegationFilter(event.target.value); resetPage(); }}>
              {FILTERS.delegation.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="action-item-filter__icon" />
          </label>

          <label className="action-item-filter action-item-filter--wide">
            <select value={ownerFilter} onChange={(event) => { setOwnerFilter(event.target.value); resetPage(); }}>
              {FILTERS.owner.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="action-item-filter__icon" />
          </label>

          <label className="action-item-filter action-item-filter--mid">
            <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); resetPage(); }}>
              {FILTERS.status.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="action-item-filter__icon" />
          </label>

          <label className="action-item-filter action-item-filter--mid">
            <select value={priorityFilter} onChange={(event) => { setPriorityFilter(event.target.value); resetPage(); }}>
              {FILTERS.priority.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <Icon name="chevron-down" className="action-item-filter__icon" />
          </label>
        </div>
      </section>

      <section className="action-item-table-wrap">
        <table className="action-item-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Tiêu đề</th>
              <th>Tên đoàn</th>
              <th>Độ ưu tiên</th>
              <th>Trạng thái</th>
              <th>Người phụ trách</th>
              <th>Hạn hoàn thành</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item) => <ActionItemTableRow key={item.id} item={item} onOpen={setSelectedItem} />)}
          </tbody>
        </table>
      </section>

      <div className="action-item-pagination-bar">
        <div className="action-item-page-size">
          <span>Hiển thị</span>
          <label className="action-item-page-size__select">
            <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); resetPage(); }}>
              {FILTERS.pageSize.map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
            <Icon name="chevron-down" className="action-item-page-size__icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="action-item-pagination">
          <button className="action-item-pagination__nav" type="button" disabled={safePage === 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>
            <Icon name="arrow-left" className="action-item-pagination__icon" />
            <span>Trước</span>
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button key={page} className={`action-item-pagination__page${page === safePage ? " action-item-pagination__page--active" : ""}`} type="button" onClick={() => setCurrentPage(page)}>
              {page}
            </button>
          ))}

          <button className="action-item-pagination__nav" type="button" disabled={safePage === totalPages} onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}>
            <span>Sau</span>
            <Icon name="chevron-right" className="action-item-pagination__icon" />
          </button>
        </div>

        <div className="action-item-total">{`Tổng: ${filteredItems.length} mục`}</div>
      </div>
    </main>
  );
}
