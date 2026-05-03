import React from "react";
import { Icon } from "../../shared/components/Icon";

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

export function ActionItemDetailScreen({ item, onBack }) {
  const commentCount = item.comments.length + item.comments.reduce((total, comment) => total + (comment.replies?.length || 0), 0);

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
          <span className={`action-item-badge ${item.overdue ? "action-item-badge--overdue" : STATUS_META[item.status] || ""}`}>
            {item.overdue ? "Quá hạn" : item.status}
          </span>
          <span className="action-item-detail-summary__label">Độ ưu tiên:</span>
          <span className={`action-item-badge ${PRIORITY_META[item.priority] || ""}`}>{item.priority}</span>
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
                <h2>{`Trao đổi / Bình luận (${commentCount})`}</h2>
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
