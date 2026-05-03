import React, { useMemo, useState } from "react";
import { Icon } from "../../shared/components/Icon";
import { ScheduleDetailView } from "./schedule-detail.view";

const FILTER_GROUPS = {
  delegation: ["Tất cả đoàn", "Tập đoàn ABC", "Samsung Electronics", "Toyota Motor"],
  status: ["Tất cả trạng thái", "Sắp diễn ra", "Hoàn thành", "Đã hủy"],
  department: ["Sở KH&ĐT", "Sở Công Thương", "Sở TT&TT"],
  pageSize: [5, 10, 15],
};

const SCHEDULE_DAYS = [
  {
    id: "2026-01-15",
    label: "T5, 15/01/2026",
    itemCount: 2,
    items: [
      {
        id: "sch-1",
        start: "15:30",
        end: "18:00",
        title: "Khảo sát KCN Quang Minh",
        location: "KCN Quang Minh, Hà Nội",
        delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
        department: "Sở KH&ĐT",
        attendees: "Chủ tịch UBND tỉnh, Giám đốc Sở KH&ĐT, Giám đốc Ban QLKCNS",
        accent: "schedule-item--amber",
      },
      {
        id: "sch-2",
        start: "21:00",
        end: "23:30",
        title: "Làm việc với UBND tỉnh",
        location: "UBND tỉnh, phòng họp A",
        delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
        department: "Sở KH&ĐT",
        attendees: "Chủ tịch UBND tỉnh, Giám đốc Sở KH&ĐT",
        status: "cancelled",
        accent: "schedule-item--red",
      },
    ],
  },
  {
    id: "2026-01-16",
    label: "T6, 16/01/2026",
    itemCount: 2,
    items: [
      {
        id: "sch-3",
        start: "16:00",
        end: "19:00",
        title: "Thăm nhà máy điện mặt trời Dung Quất",
        location: "Nhà máy điện mặt trời Dung Quất, Quảng Ngãi",
        delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
        department: "Sở Công Thương",
        attendees: "Phó Chủ tịch UBND tỉnh, Giám đốc Sở Công Thương",
        status: "completed",
        accent: "schedule-item--green",
      },
      {
        id: "sch-4",
        start: "21:00",
        end: "00:00",
        title: "Hội nghị đầu tư với Samsung",
        location: "Khách sạn Mường Thanh, Hội trường A",
        delegation: "Samsung Electronics - Hội nghị đầu tư",
        department: "Sở KH&ĐT",
        attendees: "Chủ tịch UBND tỉnh, Giám đốc Sở KH&ĐT",
        status: "upcoming",
        accent: "schedule-item--amber",
      },
    ],
  },
  {
    id: "2026-01-17",
    label: "T7, 17/01/2026",
    itemCount: 1,
    items: [
      {
        id: "sch-5",
        start: "16:00",
        end: "19:00",
        title: "Thăm nhà máy điện mặt trời Dung Quất",
        location: "Nhà máy điện mặt trời Dung Quất, Quảng Ngãi",
        delegation: "Tập đoàn ABC - khảo sát đầu tư KCN",
        department: "Sở Công Thương",
        attendees: "Phó Chủ tịch UBND tỉnh, Giám đốc Sở Công Thương",
        status: "completed",
        accent: "schedule-item--green",
      },
    ],
  },
];

const STATUS_META = {
  upcoming: { label: "Sắp diễn ra", className: "schedule-badge--upcoming" },
  completed: { label: "Hoàn thành", className: "schedule-badge--completed" },
  cancelled: { label: "Đã hủy", className: "schedule-badge--cancelled" },
};

function buildScheduleDetail(item) {
  const statusKey = item.status || "upcoming";
  const statusMeta = STATUS_META[statusKey] || STATUS_META.upcoming;
  const attendeeNames = item.attendees.split(",").map((entry) => entry.trim()).filter(Boolean);
  const attendees = attendeeNames.map((name, index) => ({ name, role: index === 0 ? "Ban giám đốc" : "" }));
  const [dayLabel = "", dateLabel = ""] = (item.dayLabel || "").split(", ");

  return {
    delegationTitle: item.delegation,
    sessionTitle: item.title,
    startDate: dateLabel || item.date || "12/01/2026",
    endDate: dateLabel || item.date || "12/01/2026",
    startTime: item.start,
    endTime: item.end,
    location: item.location,
    hostUnit: item.department,
    chairPerson: attendeeNames[0] || "Nguyễn Văn An",
    attendees,
    createdBy: attendeeNames[1] || "Nguyễn Văn An",
    createdAt: item.updatedAt || "17:15 20/12/2025",
    updatedBy: attendeeNames[1] || "Nguyễn Văn An",
    updatedAt: item.updatedAt || "17:15 20/12/2025",
    detailStatusLabel: statusKey === "upcoming" ? "Đang diễn ra" : statusMeta.label,
    detailStatusClassName:
      statusKey === "upcoming" ? "schedule-detail-badge schedule-detail-badge--live" : `schedule-badge ${statusMeta.className}`,
    noteSections: [
      {
        title: "Mục tiêu buổi làm việc",
        body: item.noteGoal || `Trao đổi các nội dung trọng tâm của buổi "${item.title}", rà soát nhu cầu phối hợp và thống nhất đầu mối triển khai giữa các bên tham dự.`,
      },
      {
        title: "Nội dung làm việc theo thời gian",
        body:
          item.noteAgenda ||
          `${item.start} – ${item.end}: ${item.title}. Đại diện các bên trình bày kế hoạch, trao đổi khó khăn hiện tại, thống nhất các bước xử lý và đầu việc cần hoàn thiện sau buổi làm việc.`,
      },
      {
        title: "Kết quả kỳ vọng",
        body:
          item.noteOutcome ||
          "Thống nhất nội dung chính của buổi làm việc, làm rõ trách nhiệm phối hợp của từng đơn vị và tạo cơ sở để tiếp tục theo dõi trong các phiên tiếp theo.",
      },
    ],
  };
}

function ScheduleActions() {
  return (
    <div className="schedule-item__actions">
      <button className="schedule-icon-button" type="button" aria-label="Chỉnh sửa lịch trình" onClick={(event) => event.stopPropagation()}>
        <Icon name="edit-2" />
      </button>
      <button className="schedule-icon-button" type="button" aria-label="Xóa lịch trình" onClick={(event) => event.stopPropagation()}>
        <Icon name="trash-2" />
      </button>
    </div>
  );
}

function ScheduleItem({ item, onOpenDetail }) {
  const statusKey = item.status || "upcoming";
  const statusMeta = STATUS_META[statusKey] || STATUS_META.upcoming;

  return (
    <div className="schedule-item schedule-item--interactive" role="button" tabIndex={0} onClick={() => onOpenDetail(item)} onKeyDown={(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onOpenDetail(item);
      }
    }}>
      <div className="schedule-item__time">
        <span>{item.start}</span>
        <span className="schedule-item__dash">-</span>
        <span>{item.end}</span>
      </div>

      <div className={`schedule-item__line ${item.accent}`} />

      <div className="schedule-item__content">
        <h3>{item.title}</h3>
        <div className="schedule-item__detail-row">
          <Icon name="map-pin" className="schedule-item__detail-icon" />
          <span>{item.location}</span>
        </div>
        <div className="schedule-item__detail-row schedule-item__detail-row--accent">
          <span>{item.delegation}</span>
        </div>
        <div className="schedule-item__detail-row">
          <Icon name="briefcase" className="schedule-item__detail-icon" />
          <span>{item.department}</span>
        </div>
        <div className="schedule-item__detail-row">
          <Icon name="users" className="schedule-item__detail-icon" />
          <span>{item.attendees}</span>
        </div>
      </div>

      <div className="schedule-item__meta">
        <span className={`schedule-badge ${statusMeta.className}`}>{statusMeta.label}</span>
        {statusKey === "upcoming" ? <ScheduleActions /> : null}
      </div>
    </div>
  );
}

export function SchedulePage() {
  const [delegationFilter, setDelegationFilter] = useState(FILTER_GROUPS.delegation[0]);
  const [statusFilter, setStatusFilter] = useState(FILTER_GROUPS.status[0]);
  const [departmentFilter, setDepartmentFilter] = useState(FILTER_GROUPS.department[0]);
  const [pageSize, setPageSize] = useState(5);
  const [selectedItem, setSelectedItem] = useState(null);

  const visibleDays = useMemo(() => {
    const flattened = SCHEDULE_DAYS.map((day) => ({
      ...day,
      items: day.items
        .map((item) => ({ ...item, dayLabel: day.label }))
        .filter((item) => {
        const matchesDelegation =
          delegationFilter === "Tất cả đoàn" || item.delegation.includes(delegationFilter);
        const matchesStatus =
          statusFilter === "Tất cả trạng thái" || (STATUS_META[item.status || "upcoming"] || STATUS_META.upcoming).label === statusFilter;
        const matchesDepartment = item.department === departmentFilter;

        return matchesDelegation && matchesStatus && matchesDepartment;
      }),
    })).filter((day) => day.items.length);

    let remaining = pageSize;
    return flattened
      .map((day) => {
        const items = day.items.slice(0, remaining);
        remaining -= items.length;
        return { ...day, items };
      })
      .filter((day) => day.items.length && remaining >= -999);
  }, [delegationFilter, statusFilter, departmentFilter, pageSize]);

  const totalItems = visibleDays.reduce((sum, day) => sum + day.items.length, 0);
  const detail = selectedItem ? buildScheduleDetail(selectedItem) : null;

  if (detail) {
    return <ScheduleDetailView detail={detail} onBack={() => setSelectedItem(null)} />;
  }

  return (
    <main className="schedule-page">
      <section className="schedule-header-card">
        <div className="schedule-header-card__title">
          <h1>Lịch trình</h1>
          <p>Quản lý các buổi làm việc theo đoàn bạn phụ trách</p>
        </div>

        <div className="schedule-filters">
          <label className="schedule-filter schedule-filter--date">
            <Icon name="calendar" className="schedule-filter__icon" />
            <span>07/01/2026 - 19/01/2026</span>
            <Icon name="chevron-down" className="schedule-filter__caret" />
          </label>

          <label className="schedule-filter">
            <select value={delegationFilter} onChange={(event) => setDelegationFilter(event.target.value)}>
              {FILTER_GROUPS.delegation.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="schedule-filter__caret" />
          </label>

          <label className="schedule-filter">
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              {FILTER_GROUPS.status.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="schedule-filter__caret" />
          </label>

          <label className="schedule-filter schedule-filter--unit">
            <span className="schedule-filter__prefix">Đơn vị:</span>
            <select value={departmentFilter} onChange={(event) => setDepartmentFilter(event.target.value)}>
              {FILTER_GROUPS.department.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="schedule-filter__caret" />
          </label>
        </div>
      </section>

      <section className="schedule-board">
        <div className="schedule-board__top">
          <h2>Lịch sắp tới</h2>
          <div className="schedule-board__tools">
            <div className="schedule-view-toggle">
              <button className="schedule-view-toggle__button schedule-view-toggle__button--active" type="button" aria-label="Xem dạng danh sách">
                <Icon name="list" />
              </button>
              <button className="schedule-view-toggle__button" type="button" aria-label="Xem dạng lịch">
                <Icon name="calendar-days" />
              </button>
            </div>
          </div>
        </div>

        <div className="schedule-groups">
          {visibleDays.map((day) => (
            <section key={day.id} className="schedule-day-group">
              <header className="schedule-day-group__header">
                <div className="schedule-day-group__label">
                  <Icon name="calendar" className="schedule-day-group__icon" />
                  <span>{day.label}</span>
                  <span className="schedule-day-group__count">({day.items.length} buổi)</span>
                </div>
              </header>

              <div className="schedule-day-group__items">
                {day.items.map((item) => (
                  <ScheduleItem key={item.id} item={item} onOpenDetail={setSelectedItem} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <div className="schedule-pagination-bar">
        <div className="schedule-page-size">
          <span>Hiển thị</span>
          <label className="schedule-page-size__select">
            <select value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))}>
              {FILTER_GROUPS.pageSize.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="schedule-page-size__icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="schedule-pagination">
          <button className="schedule-pagination__nav" type="button" disabled>
            <Icon name="arrow-left" />
            <span>Trước</span>
          </button>
          <button className="schedule-pagination__page schedule-pagination__page--active" type="button">1</button>
          <button className="schedule-pagination__page" type="button">2</button>
          <button className="schedule-pagination__page" type="button">3</button>
          <button className="schedule-pagination__nav" type="button">
            <span>Sau</span>
            <Icon name="chevron-right" />
          </button>
        </div>

        <div className="schedule-total">Tổng: {totalItems} mục</div>
      </div>
    </main>
  );
}
