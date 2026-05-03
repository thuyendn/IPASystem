import React from "react";
import { Icon } from "../../shared/components/Icon";

export function ScheduleDetailView({ detail, onBack }) {
  return (
    <main className="schedule-page schedule-session-detail-page">
      <section className="schedule-session-detail">
        <div className="schedule-session-detail__backbar">
          <button className="schedule-session-detail__back" type="button" onClick={onBack}>
            <Icon name="arrow-left" className="schedule-session-detail__back-icon" />
            <span>Quay lại danh sách</span>
          </button>
        </div>

        <section className="schedule-session-detail__hero">
          <div className="schedule-session-detail__hero-text">
            <h1>{detail.sessionTitle}</h1>
            <div className="schedule-session-detail__delegation">
              <Icon name="briefcase" className="schedule-session-detail__hero-icon" />
              <span>{detail.delegationTitle}</span>
            </div>
          </div>

          <div className="schedule-session-detail__hero-actions">
            <span className={detail.detailStatusClassName}>{detail.detailStatusLabel}</span>
            <button className="schedule-session-detail__edit" type="button">
              <Icon name="edit-2" className="schedule-session-detail__edit-icon" />
              <span>Sửa thông tin</span>
            </button>
          </div>
        </section>

        <div className="schedule-session-detail__grid">
          <section className="schedule-session-detail__card schedule-session-detail__card--main">
            <h2>Thông tin chung</h2>
            <div className="schedule-session-detail__info-grid">
              <div className="schedule-session-detail__field schedule-session-detail__field--full">
                <span>Đoàn làm việc</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="briefcase" className="schedule-session-detail__field-icon" />
                  <strong>{detail.delegationTitle}</strong>
                </div>
              </div>
              <div className="schedule-session-detail__field schedule-session-detail__field--full">
                <span>Tiêu đề buổi làm việc</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="note" className="schedule-session-detail__field-icon" />
                  <strong>{detail.sessionTitle}</strong>
                </div>
              </div>
              <div className="schedule-session-detail__field">
                <span>Ngày bắt đầu</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="calendar" className="schedule-session-detail__field-icon" />
                  <strong>{detail.startDate}</strong>
                </div>
              </div>
              <div className="schedule-session-detail__field">
                <span>Ngày kết thúc</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="calendar" className="schedule-session-detail__field-icon" />
                  <strong>{detail.endDate}</strong>
                </div>
              </div>
              <div className="schedule-session-detail__field">
                <span>Giờ bắt đầu</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="clock" className="schedule-session-detail__field-icon" />
                  <strong>{detail.startTime}</strong>
                </div>
              </div>
              <div className="schedule-session-detail__field">
                <span>Giờ kết thúc</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="clock" className="schedule-session-detail__field-icon" />
                  <strong>{detail.endTime}</strong>
                </div>
              </div>
              <div className="schedule-session-detail__field schedule-session-detail__field--full">
                <span>Địa điểm</span>
                <div className="schedule-session-detail__field-value">
                  <Icon name="map-pin" className="schedule-session-detail__field-icon" />
                  <strong>{detail.location}</strong>
                </div>
              </div>
            </div>
          </section>

          <div className="schedule-session-detail__side">
            <section className="schedule-session-detail__card">
              <div className="schedule-session-detail__side-stack">
                <div className="schedule-session-detail__field schedule-session-detail__field--full">
                  <span>Đơn vị chủ trì</span>
                  <div className="schedule-session-detail__field-value">
                    <Icon name="briefcase" className="schedule-session-detail__field-icon" />
                    <strong>{detail.hostUnit}</strong>
                  </div>
                </div>
                <div className="schedule-session-detail__field schedule-session-detail__field--full">
                  <span>Người chủ trì buổi làm việc</span>
                  <div className="schedule-session-detail__field-value">
                    <Icon name="user-round" className="schedule-session-detail__field-icon" />
                    <strong>{detail.chairPerson}</strong>
                  </div>
                </div>
              </div>
            </section>

            <section className="schedule-session-detail__card">
              <div className="schedule-session-detail__title-row">
                <div className="schedule-session-detail__heading">
                  <Icon name="users" className="schedule-session-detail__heading-icon" />
                  <h2>Thành viên tham dự</h2>
                </div>
                <small>{`Tổng số: ${detail.attendees.length} người`}</small>
              </div>
              <div className="schedule-session-detail__attendees">
                {detail.attendees.map((member, index) => (
                  <div key={`${member.name}-${index}`} className="schedule-session-detail__attendee">
                    <span className="schedule-session-detail__attendee-index">{index + 1}</span>
                    <strong>{member.name}</strong>
                    {member.role ? <span className="schedule-session-detail__attendee-badge">{member.role}</span> : null}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="schedule-session-detail__card schedule-session-detail__note-card">
          <div className="schedule-session-detail__heading">
            <Icon name="note" className="schedule-session-detail__heading-icon" />
            <h2>Ghi chú</h2>
          </div>
          <div className="schedule-session-detail__note-body">
            {detail.noteSections.map((section) => (
              <div key={section.title} className="schedule-session-detail__note-section">
                <strong>{section.title}</strong>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="schedule-session-detail__meta">
          <div><span>Người tạo:</span><strong>{detail.createdBy}</strong></div>
          <div><span>Tạo lúc:</span><strong>{detail.createdAt}</strong></div>
          <div><span>Người cập nhật:</span><strong>{detail.updatedBy}</strong></div>
          <div><span>Cập nhật gần nhất:</span><strong>{detail.updatedAt}</strong></div>
        </section>
      </section>
    </main>
  );
}
