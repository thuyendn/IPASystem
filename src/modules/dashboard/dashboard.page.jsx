import React from "react";
import { Icon } from "../../shared/components/Icon";
import {
  dashboardDelegations,
  dashboardStats,
  dashboardTasks,
} from "./dashboard.data";

function StatCard({ label, value, extra, icon, tone }) {
  return (
    <article className="stat-card">
      <div>
        <p className="stat-card__label">{label}</p>
        <div className="stat-card__value-row">
          <h2 className="stat-card__value">{value}</h2>
          {extra ? <span className="stat-card__extra">{extra}</span> : null}
        </div>
      </div>
      <div className={`stat-card__icon stat-card__icon--${tone}`}>
        <Icon name={icon} />
      </div>
    </article>
  );
}

function SectionAction({ children }) {
  return (
    <button className="section-action" type="button">
      <span>{children}</span>
      <Icon name="chevron-right" />
    </button>
  );
}

function TaskPanel() {
  return (
    <section className="panel panel--tasks">
      <div className="panel__header">
        <h3>Đầu việc của tôi</h3>
        <p>Ưu tiên theo deadline và mức độ quan trọng</p>
      </div>

      <div className="task-list">
        {dashboardTasks.map((task) => (
          <article className="task-item" key={task.title}>
            <div className="task-item__title-row">
              <h4>{task.title}</h4>
              {task.overdue ? <span className="badge badge--danger">Quá hạn</span> : null}
            </div>
            <p className="task-item__project">{task.project}</p>
            <div className="task-item__meta">
              <span className="meta-inline">
                <Icon name="clock" />
                {task.deadline}
              </span>
              <span className="badge badge--priority">{task.priority}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="panel__footer">
        <SectionAction>Xem tất cả đầu việc</SectionAction>
      </div>
    </section>
  );
}

function SchedulePanel() {
  return (
    <section className="panel panel--schedule">
      <div className="panel__header">
        <h3>Lịch trình sắp tới</h3>
        <p>7 ngày tới</p>
      </div>

      <div className="empty-state">
        <div className="empty-state__icon">
          <Icon name="calendar" />
        </div>
        <p>Không có lịch sắp tới</p>
      </div>

      <div className="panel__footer">
        <SectionAction>Xem lịch trình</SectionAction>
      </div>
    </section>
  );
}

function DelegationPanel() {
  return (
    <section className="panel panel--delegations">
      <div className="panel__header">
        <h3>Đoàn tôi phụ trách</h3>
        <p>Các đoàn đang được giao phụ trách</p>
      </div>

      <div className="delegation-list">
        {dashboardDelegations.map((item) => (
          <article className="delegation-item" key={item.title}>
            <div className="delegation-item__body">
              <div className="delegation-item__title-row">
                <h4>{item.title}</h4>
                <span
                  className={`badge ${
                    item.status === "Chờ duyệt" ? "badge--warning" : "badge--muted"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <div className="delegation-item__meta">
                <span className="meta-inline">
                  <Icon name="calendar" />
                  {item.dateRange}
                </span>
                <span className="meta-dot">•</span>
                <span>{item.people}</span>
              </div>
              {item.overdue ? (
                <span className="badge badge--danger badge--wide">Có việc quá hạn</span>
              ) : null}
            </div>
            <button className="icon-button icon-button--plain" type="button" aria-label="Chi tiết">
              <Icon name="chevron-right" />
            </button>
          </article>
        ))}
      </div>

      <div className="panel__footer">
        <SectionAction>Xem toàn bộ danh sách đoàn</SectionAction>
      </div>
    </section>
  );
}

export function DashboardPage({ userName = "Nguyễn Văn An" }) {
  return (
    <main className="dashboard-page">
      <h1>Xin chào, {userName}</h1>

      <section className="stats-grid">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="content-grid">
        <TaskPanel />
        <SchedulePanel />
      </section>

      <DelegationPanel />
    </main>
  );
}
