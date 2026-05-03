import React from "react";

const taskBars = [
  { label: "Quá hạn", value: 13, max: 24, tone: "danger" },
  { label: "Sắp tới hạn", value: 4, max: 24, tone: "warning" },
  { label: "Đúng hạn", value: 22, max: 24, tone: "success" },
];

const calendarDays = [
  ["", "", "", "1", "2", "3", "4"],
  ["5", "6", "7", "8", "9", "10", "11"],
  ["12", "13", "14", "15", "16", "17", "18"],
  ["19", "20", "21", "22", "23", "24", "25"],
  ["26", "27", "28", "29", "30", "31", ""],
];

const highlightedDays = new Set(["15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"]);
const activeDay = "27";

const delegationStatusItems = [
  { label: "Nháp", count: 5, percent: 14, tone: "#94a3b8" },
  { label: "Chờ duyệt", count: 3, percent: 8, tone: "#fb923c" },
  { label: "Cần chỉnh sửa", count: 2, percent: 5, tone: "#fbbf24" },
  { label: "Đã hủy", count: 5, percent: 14, tone: "#ef4444" },
  { label: "Đang diễn ra", count: 7, percent: 19, tone: "#a855f7" },
  { label: "Đã duyệt", count: 6, percent: 17, tone: "#3b82f6" },
  { label: "Đã kết thúc", count: 5, percent: 14, tone: "#10b981" },
];

const activityBars = [
  { label: "14/1", value: 1 },
  { label: "15/1", value: 2 },
  { label: "16/1", value: 2 },
  { label: "17/1", value: 2 },
  { label: "18/1", value: 4 },
  { label: "19/1", value: 4 },
  { label: "20/1", value: 6 },
  { label: "21/1", value: 6 },
  { label: "22/1", value: 8 },
  { label: "23/1", value: 6 },
  { label: "24/1", value: 7 },
  { label: "25/1", value: 5 },
  { label: "26/1", value: 5 },
  { label: "27/1", value: 3 },
];

const countryStats = [
  { flag: "🇰🇷", label: "Hàn Quốc", count: 8, width: 32 },
  { flag: "🇯🇵", label: "Nhật Bản", count: 6, width: 24 },
  { flag: "🇩🇪", label: "Đức", count: 4, width: 17 },
  { flag: "🇸🇬", label: "Singapore", count: 4, width: 17 },
  { flag: "🌐", label: "Khác", count: 3, width: 13 },
];

const sectorStats = [
  { label: "Công nghệ thông tin", percent: 40, count: 10 },
  { label: "Sản xuất điện tử", percent: 28, count: 7 },
  { label: "Năng lượng tái tạo", percent: 20, count: 5 },
  { label: "Y tế & Dược phẩm", percent: 12, count: 3 },
];

function DashboardCard({ title, subtitle, emoji, children, footer, compact = false }) {
  return (
    <section className={`manager-figma-card${compact ? " manager-figma-card--compact" : ""}`}>
      <header className="manager-figma-card__header">
        <div className="manager-figma-card__title-block">
          <h2>
            <span>{emoji}</span>
            <span>{title}</span>
          </h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </header>
      <div className="manager-figma-card__body">{children}</div>
      {footer ? <footer className="manager-figma-card__footer">{footer}</footer> : null}
    </section>
  );
}

function TaskOverviewCard() {
  return (
    <DashboardCard title="Đầu việc" subtitle="Tổng quan theo dõi tiến độ" emoji="📋">
      <div className="manager-task-chart">
        <div className="manager-task-chart__plot">
          <div className="manager-task-chart__grid" />
          <div className="manager-task-chart__rows">
            {taskBars.map((item) => (
              <div key={item.label} className="manager-task-chart__row">
                <span className="manager-task-chart__label">{item.label}</span>
                <div className="manager-task-chart__bar-wrap">
                  <div
                    className={`manager-task-chart__bar manager-task-chart__bar--${item.tone}`}
                    style={{ width: `${(item.value / item.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="manager-task-chart__ticks">
            {[0, 6, 12, 18, 24].map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="manager-task-summary">
        {taskBars.map((item) => (
          <article key={item.label} className={`manager-task-summary__item manager-task-summary__item--${item.tone}`}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </DashboardCard>
  );
}

function CalendarCard() {
  return (
    <DashboardCard title="Lịch đoàn" emoji="📅" compact>
      <div className="manager-calendar__toolbar">
        <div className="manager-calendar__filters">
          <button type="button" className="manager-calendar__filter">
            <span>Tháng 1</span>
            <span>⌄</span>
          </button>
          <button type="button" className="manager-calendar__filter">
            <span>2026</span>
            <span>⌄</span>
          </button>
        </div>
        <button type="button" className="manager-calendar__today">
          Hôm nay
        </button>
      </div>

      <div className="manager-calendar">
        {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((label) => (
          <div key={label} className="manager-calendar__weekday">
            {label}
          </div>
        ))}

        {calendarDays.flat().map((day, index) => {
          const hasEvent = highlightedDays.has(day);
          const isActive = day === activeDay;

          return (
            <div
              key={`${day}-${index}`}
              className={`manager-calendar__day${isActive ? " manager-calendar__day--active" : ""}`}
            >
              {day ? (
                <>
                  <span className={hasEvent ? "manager-calendar__day-number manager-calendar__day-number--bold" : "manager-calendar__day-number"}>
                    {day}
                  </span>
                  {hasEvent ? <span className="manager-calendar__dot" /> : null}
                </>
              ) : null}
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}

function DelegationStatusCard() {
  const gradient = `conic-gradient(${delegationStatusItems
    .map((item, index) => {
      const previous = delegationStatusItems
        .slice(0, index)
        .reduce((sum, entry) => sum + entry.percent, 0);
      return `${item.tone} ${previous}% ${previous + item.percent}%`;
    })
    .join(", ")})`;

  return (
    <DashboardCard title="Tình trạng đoàn" subtitle="Phân bố trạng thái các đoàn của đơn vị" emoji="📊">
      <div className="manager-status">
        <div className="manager-status__donut-wrap">
          <div className="manager-status__donut" style={{ backgroundImage: gradient }}>
            <div className="manager-status__donut-hole" />
          </div>
        </div>

        <div className="manager-status__legend">
          {delegationStatusItems.map((item) => (
            <article key={item.label} className="manager-status__legend-item">
              <div className="manager-status__legend-label">
                <span className="manager-status__legend-dot" style={{ backgroundColor: item.tone }} />
                <span>{item.label}</span>
              </div>
              <strong>{`${item.count} (${item.percent}%)`}</strong>
            </article>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}

function RecentActivityCard() {
  return (
    <DashboardCard
      title="Hoạt động đoàn gần đây"
      subtitle="Số lượng đoàn hoạt động trong 14 ngày gần nhất"
      emoji="📈"
      footer={<p className="manager-activity__footer-note">Tổng: 61 lượt đoàn trong 14 ngày</p>}
    >
      <div className="manager-activity">
        <div className="manager-activity__y-axis">
          {[8, 6, 4, 2, 0].map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className="manager-activity__chart">
          <div className="manager-activity__grid" />
          <div className="manager-activity__bars">
            {activityBars.map((item) => (
              <div key={item.label} className="manager-activity__bar-group">
                <div className="manager-activity__bar-wrap">
                  <div
                    className="manager-activity__bar"
                    style={{ height: `${(item.value / 8) * 100}%` }}
                  />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <div className="manager-activity__axis-label manager-activity__axis-label--y">
            Số đoàn
          </div>
          <div className="manager-activity__axis-label manager-activity__axis-label--x">
            Ngày
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

function CountryStatsCard() {
  return (
    <DashboardCard title="Thống kê đối tác theo quốc gia" emoji="🌐">
      <div className="manager-progress-list">
        {countryStats.map((item) => (
          <article key={item.label} className="manager-progress-list__item">
            <div className="manager-progress-list__row">
              <div className="manager-progress-list__label">
                <span className="manager-progress-list__flag">{item.flag}</span>
                <span>{item.label}</span>
              </div>
              <strong>{`${item.count} đối tác`}</strong>
            </div>
            <div className="manager-progress-list__track">
              <div className="manager-progress-list__fill" style={{ width: `${item.width}%` }} />
            </div>
          </article>
        ))}
      </div>
    </DashboardCard>
  );
}

function SectorStatsCard() {
  return (
    <DashboardCard title="Thống kê đối tác theo lĩnh vực" emoji="🎁">
      <div className="manager-progress-list manager-progress-list--sector">
        {sectorStats.map((item) => (
          <article key={item.label} className="manager-progress-list__item">
            <div className="manager-progress-list__row manager-progress-list__row--sector">
              <span>{item.label}</span>
              <div className="manager-progress-list__meta">
                <small>{`${item.percent}%`}</small>
                <strong>{`${item.count} đối tác`}</strong>
              </div>
            </div>
            <div className="manager-progress-list__track">
              <div className="manager-progress-list__fill" style={{ width: `${item.percent}%` }} />
            </div>
          </article>
        ))}
      </div>
    </DashboardCard>
  );
}

export function ManagerPage({ userName = "Nguyễn Văn A" }) {
  return (
    <main className="dashboard-page manager-figma-page">
      <h1>Xin chào, {userName}</h1>

      <section className="manager-figma-grid">
        <TaskOverviewCard />
        <CalendarCard />
        <DelegationStatusCard />
        <RecentActivityCard />
        <CountryStatsCard />
        <SectorStatsCard />
      </section>
    </main>
  );
}
