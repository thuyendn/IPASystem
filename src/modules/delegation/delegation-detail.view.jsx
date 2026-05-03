import React, { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../../shared/components/Icon";
import { STATUS_META } from "./delegation.data";

const DETAIL_TABS = ["Tổng quan", "Lịch trình", "Biên bản", "Đầu việc", "Tài liệu", "Theo dõi tiến độ"];
const SCHEDULE_PAGE_SIZE_OPTIONS = [3, 6, 9];
const SCHEDULE_ENABLED_STATUSES = ["approved", "active", "completed", "cancelled"];
const ACTION_ITEM_PAGE_SIZE_OPTIONS = [5, 10, 15];
const OVERVIEW_ONLY_STATUS = "approved";
const TAB_EMPTY_STATE = {
  schedule: {
    icon: "calendar",
    title: "Lịch trình",
    description: "Tạo các buổi làm việc cho đoàn để theo dõi, phối hợp và xuất lịch trình.",
    primaryLabel: "Tạo buổi làm việc",
    secondaryLabel: "Copy từ đoàn khác",
    secondaryIcon: "copy",
  },
  minutes: {
    icon: "file-dashed",
    title: "Biên bản tóm tắt cuộc họp",
    description: "Ghi nhận nội dung thảo luận và kết luận của cuộc họp.",
    primaryLabel: "Tải lên tệp",
  },
  actionItems: {
    icon: "check",
    title: "Đầu việc theo đoàn và buổi làm việc",
    description: "Ghi nhận, theo dõi và phân công các đầu việc phát sinh trong toàn đoàn hoặc theo từng buổi làm việc cụ thể.",
    primaryLabel: "Tạo đầu việc",
  },
  documents: {
    icon: "copy-alt",
    title: "Tài liệu làm việc theo đoàn và buổi làm việc",
    description: [
      "Quản lý các tài liệu phục vụ công tác chuẩn bị và triển khai đoàn công tác như công văn, hồ sơ, tài liệu nghiên cứu, hợp đồng, dự thảo và các tài liệu liên quan khác.",
      "Tài liệu có thể gắn với đoàn, buổi làm việc hoặc đối tác để thuận tiện theo dõi và chia sẻ.",
    ],
    primaryLabel: "Tải lên tài liệu",
  },
  progress: {
    icon: "clock",
    title: "Theo dõi tiến độ",
    description: "Ghi nhận trao đổi, các bước tiếp theo và tiến độ phối hợp khi đoàn bắt đầu diễn ra.",
    primaryLabel: "Thêm tiến độ",
  },
};
const HOST_UNIT_OPTIONS = ["Sở KH&ĐT", "Sở Công Thương", "Sở TT&TT", "Sở Ngoại Vụ", "IPA Đà Nẵng"];
const CHAIR_OPTIONS = ["Nguyễn Văn An", "Trần Đức Anh", "Nguyễn Minh Tuấn", "Phạm Quang Huy"];
const EXECUTIVE_OPTIONS = ["Giám đốc IPA", "Phó Giám đốc Sở KH&ĐT", "Phó Giám đốc Sở Công Thương"];
const ATTENDEE_OPTIONS = ["Tất cả thành viên đơn vị chủ trì", "Nguyễn Minh Tuấn", "Trần Đức Anh", "Lê Hoàng Nam", "Phạm Quang Huy"];
const COPY_OPTION_ITEMS = [
  { key: "preserveTime", label: "Giữ nguyên thời gian" },
  { key: "shiftByStartDate", label: "Dịch thời gian theo ngày bắt đầu của đoàn hiện tại" },
  { key: "copyLocation", label: "Copy địa điểm" },
  { key: "copyHostUnit", label: "Copy đơn vị chủ trì" },
  { key: "copyChair", label: "Copy người chủ trì / lãnh đạo" },
  { key: "copyNote", label: "Copy ghi chú" },
];

const DEFAULT_PARTICIPANTS = [
  { name: "Nguyễn Văn An", email: "nguyenvana@gov.vn" },
  { name: "Trần Thị Bình", email: "tranthib@gov.vn" },
  { name: "Lê Văn Cần", email: "levanc@gov.vn" },
  { name: "Phạm Thị Dung", email: "phamthid@gov.vn" },
  { name: "Đỗ Văn Vinh", email: "dovani@gov.vn" },
  { name: "Lý Thị Kim", email: "lythik@gov.vn" },
  { name: "Mai Văn Lộc", email: "maivanl@gov.vn" },
  { name: "Tô Thị Mai", email: "tothim@gov.vn" },
  { name: "Hoàng Văn Yến", email: "hoangvane@gov.vn" },
  { name: "Đặng Thị Ngọc", email: "dangthif@gov.vn" },
  { name: "Vũ Văn Ngọc", email: "vuvang@gov.vn" },
  { name: "Bùi Thị Hồng", email: "buithih@gov.vn" },
  { name: "Chu Văn Nhân", email: "chuvann@gov.vn" },
  { name: "Dương Thị An", email: "duongthio@gov.vn" },
  { name: "Ngô Văn Phúc", email: "ngovanp@gov.vn" },
];

const SCHEDULE_ITEM_META = {
  upcoming: { label: "Sắp diễn ra", className: "delegation-schedule-card__status--upcoming" },
  "in-progress": { label: "Đang diễn ra", className: "delegation-schedule-card__status--active" },
  completed: { label: "Hoàn thành", className: "delegation-schedule-card__status--completed" },
  cancelled: { label: "Đã hủy", className: "delegation-schedule-card__status--cancelled" },
};
const SCHEDULE_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "Tất cả trạng thái" },
  { value: "upcoming", label: "Sắp diễn ra" },
  { value: "in-progress", label: "Đang diễn ra" },
  { value: "completed", label: "Hoàn thành" },
  { value: "cancelled", label: "Đã hủy" },
];

const ACTION_ITEM_PRIORITY_META = {
  "Khẩn cấp": "action-item-badge--priority-urgent",
  Cao: "action-item-badge--priority-high",
  "Bình thường": "action-item-badge--priority-normal",
  Thấp: "action-item-badge--priority-low",
};

const ACTION_ITEM_STATUS_META = {
  "Đang thực hiện": "action-item-badge--status-active",
  "Chưa thực hiện": "action-item-badge--status-pending",
  "Hoàn thành": "action-item-badge--status-done",
  "Bị từ chối": "action-item-badge--status-cancelled",
};

const ACTION_ITEM_STATUS_OPTIONS = ["Tất cả trạng thái", "Chưa thực hiện", "Đang thực hiện", "Hoàn thành", "Bị từ chối"];
const ACTION_ITEM_PRIORITY_OPTIONS = ["Tất cả độ ưu tiên", "Thấp", "Bình thường", "Cao", "Khẩn cấp"];

const ACTION_ITEM_STATUS_BY_SCHEDULE_STATUS = {
  upcoming: "Chưa thực hiện",
  "in-progress": "Đang thực hiện",
  completed: "Hoàn thành",
  cancelled: "Bị từ chối",
};

function buildParticipantMembers(count) {
  if (!count) return DEFAULT_PARTICIPANTS.slice(0, 8);

  if (count <= DEFAULT_PARTICIPANTS.length) {
    return DEFAULT_PARTICIPANTS.slice(0, count);
  }

  const extras = Array.from({ length: count - DEFAULT_PARTICIPANTS.length }, (_, index) => ({
    name: `Thành viên ${DEFAULT_PARTICIPANTS.length + index + 1}`,
    email: `thanhvien${DEFAULT_PARTICIPANTS.length + index + 1}@gov.vn`,
  }));

  return [...DEFAULT_PARTICIPANTS, ...extras];
}

function createEmptyScheduleForm() {
  return {
    title: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    location: "Trụ sở UBND TP. Đà Nẵng",
    hostUnit: "",
    chairPerson: "",
    executives: "",
    attendees: [],
    note: "",
  };
}

function createInitialCopyOptions() {
  return {
    preserveTime: true,
    shiftByStartDate: false,
    copyLocation: true,
    copyHostUnit: true,
    copyChair: true,
    copyNote: true,
  };
}

function reorderScheduleItems(items) {
  return items.map((item, index) => ({
    ...item,
    order: index + 1,
  }));
}

function buildCopiedScheduleItems(items, targetDelegation, options) {
  const targetStartLabel = targetDelegation.dateRange?.split(" - ")?.[0] || "Theo lịch đoàn hiện tại";

  return items.map((item, index) => ({
    ...item,
    id: `${item.id}-copy-${Date.now()}-${index}`,
    dateLabel: options.shiftByStartDate ? `Theo ngày bắt đầu đoàn hiện tại (${targetStartLabel})` : item.dateLabel,
    timeLabel: item.timeLabel,
    location: options.copyLocation ? item.location : "Sẽ cập nhật sau",
    owner: options.copyHostUnit ? item.owner : targetDelegation.organization || targetDelegation.department,
    note: options.copyNote ? item.note : "Chưa cập nhật ghi chú",
    status: "upcoming",
    updatedAt: "Vừa xong",
  }));
}

function isOverviewOnlyDelegation(delegation) {
  return delegation.status === OVERVIEW_ONLY_STATUS;
}

function DelegationTabEmptyState({
  icon,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  secondaryIcon = "copy",
  onPrimary,
  onSecondary,
}) {
  const descriptionLines = Array.isArray(description) ? description : [description];

  return (
    <section className="delegation-tab-empty">
      <div className="delegation-tab-empty__content">
        <span className="delegation-tab-empty__icon-wrap">
          <Icon name={icon} className="delegation-tab-empty__icon" />
        </span>
        <h2>{title}</h2>
        <div className="delegation-tab-empty__description">
          {descriptionLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="delegation-tab-empty__actions">
          {primaryLabel ? (
            <button className="delegation-tab-empty__button delegation-tab-empty__button--primary" type="button" onClick={onPrimary}>
              <Icon name="plus" className="delegation-tab-empty__button-icon" />
              <span>{primaryLabel}</span>
            </button>
          ) : null}
          {secondaryLabel ? (
            <button className="delegation-tab-empty__button delegation-tab-empty__button--secondary" type="button" onClick={onSecondary}>
              <Icon name={secondaryIcon} className="delegation-tab-empty__button-icon" />
              <span>{secondaryLabel}</span>
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function OverviewPanel({ delegation }) {
  const participantMembers = useMemo(() => {
    if (delegation.participantMembers?.length) return delegation.participantMembers;
    return buildParticipantMembers(delegation.members);
  }, [delegation]);

  return (
    <div className="delegation-detail-layout">
      <section className="delegation-detail-card">
        <div className="delegation-detail-card__header">
          <h2>Thông tin đoàn</h2>
        </div>

        <div className="delegation-overview-grid">
          <div className="delegation-overview-field">
            <span>Mã đoàn</span>
            <strong>{delegation.id}</strong>
          </div>
          <div className="delegation-overview-field">
            <span>Tên đoàn</span>
            <strong>{delegation.primaryPartner}</strong>
          </div>
          <div className="delegation-overview-field">
            <span>Đơn vị chủ trì</span>
            <strong>{delegation.organization || delegation.department}</strong>
          </div>
          <div className="delegation-overview-field">
            <span>Thời gian dự kiến</span>
            <strong>{delegation.dateRange}</strong>
          </div>
          <div className="delegation-overview-field delegation-overview-field--full">
            <span>Nội dung chính</span>
            <strong>{delegation.summary}</strong>
          </div>
        </div>
      </section>

      <section className="delegation-detail-card">
        <div className="delegation-detail-card__header">
          <h2>Danh sách đối tác</h2>
        </div>

        <div className="delegation-chip-list">
          {delegation.partners.map((partner) => (
            <span key={partner.name} className="delegation-detail-chip delegation-detail-chip--partner">
              {partner.name}
            </span>
          ))}
        </div>
      </section>

      <section className="delegation-detail-card">
        <div className="delegation-detail-card__header">
          <h2>Danh sách thành viên tham gia</h2>
        </div>

        <div className="delegation-member-list">
          {participantMembers.map((member) => (
            <article key={`${member.name}-${member.email}`} className="delegation-member-chip">
              <strong>{member.name}</strong>
              <span>{member.email}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="delegation-detail-card">
        <div className="delegation-detail-card__header">
          <h2>Thông tin bổ sung</h2>
        </div>

        <div className="delegation-overview-grid delegation-overview-grid--meta">
          <div className="delegation-overview-field">
            <span>Nhân viên phụ trách chính</span>
            <strong>{delegation.ownerName}</strong>
          </div>
          <div className="delegation-overview-field">
            <span>Thời gian tạo đoàn</span>
            <strong>{delegation.createdAt}</strong>
          </div>
          <div className="delegation-overview-field">
            <span>Người phê duyệt</span>
            <strong>{delegation.approvedBy}</strong>
          </div>
          <div className="delegation-overview-field">
            <span>Thời gian phê duyệt</span>
            <strong>{delegation.approvedAt}</strong>
          </div>
        </div>
      </section>
    </div>
  );
}

function ScheduleListEmpty({ isFiltered = false, onOpenCreate, onOpenCopy }) {
  if (!isFiltered) {
    return (
      <DelegationTabEmptyState
        {...TAB_EMPTY_STATE.schedule}
        onPrimary={onOpenCreate}
        onSecondary={onOpenCopy}
      />
    );
  }

  return (
    <section className="delegation-detail-card delegation-detail-card--placeholder">
      <div className="delegation-detail-placeholder">
        <Icon name="calendar" className="delegation-detail-placeholder__icon" />
        <h2>Lịch trình</h2>
        <p>Không tìm thấy buổi làm việc phù hợp với bộ lọc hiện tại.</p>
        <p>Thử đổi từ khóa tìm kiếm hoặc chọn lại trạng thái để xem thêm kết quả.</p>
      </div>
    </section>
  );
}

function ScheduleDisabledState({ delegation }) {
  return (
    <section className="delegation-detail-card delegation-detail-card--placeholder">
      <div className="delegation-detail-placeholder">
        <Icon name="calendar" className="delegation-detail-placeholder__icon" />
        <h2>Lịch trình</h2>
        <p>Danh sách lịch trình chỉ hiển thị khi đoàn đã duyệt, đang diễn ra, đã hoàn thành hoặc đã hủy.</p>
        <p>{`Trạng thái hiện tại: ${STATUS_META[delegation.status]?.label || delegation.status}`}</p>
      </div>
    </section>
  );
}
function formatScheduleDate(value, fallbackLabel) {
  if (!value) return fallbackLabel || "Chưa cập nhật";
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return fallbackLabel || value;
  return `${day}/${month}/${year}`;
}

function createScheduleFormFromItem(item, delegation) {
  const [startTime = "", endTime = ""] = (item.timeLabel || "").split(" - ");

  return {
    title: item.title || "",
    startDate: item.startDate || delegation.startDate || "",
    endDate: item.endDate || delegation.endDate || item.startDate || "",
    startTime,
    endTime,
    location: item.location || "",
    hostUnit: item.owner || delegation.organization || delegation.department || "",
    chairPerson: item.chairPerson || delegation.ownerName || "",
    executives: item.executives || "",
    attendees: Array.isArray(item.attendees) ? item.attendees : (item.attendees ? [item.attendees] : []),
    note: item.note || "",
  };
}

function buildScheduleItemFromForm(item, form, delegation) {
  const fallbackDateLabel = item.dateLabel || delegation.dateRange || "Chưa cập nhật";
  const startDateLabel = formatScheduleDate(form.startDate, fallbackDateLabel);
  const endDateLabel = formatScheduleDate(form.endDate, fallbackDateLabel);
  const dateLabel = form.startDate && form.endDate && form.startDate !== form.endDate ? `${startDateLabel} - ${endDateLabel}` : startDateLabel;
  const timeLabel = [form.startTime, form.endTime].filter(Boolean).join(" - ") || item.timeLabel;

  return {
    ...item,
    title: form.title || item.title,
    startDate: form.startDate,
    endDate: form.endDate,
    timeLabel,
    location: form.location || item.location,
    owner: form.hostUnit || item.owner,
    chairPerson: form.chairPerson,
    executives: form.executives,
    attendees: form.attendees,
    note: form.note || item.note,
    dateLabel,
    updatedAt: "Vừa xong",
  };
}
function createMinutesUploadForm(initialValues = {}) {
  return {
    fileName: "",
    title: "",
    sessionId: "",
    description: "",
    ...initialValues,
  };
}

function getMinutesVersionNumber(item) {
  return Number.parseInt(String(item?.version || "v1").replace(/[^0-9]/g, ""), 10) || 1;
}

function getNextMinutesVersion(targetItem, minutesItems) {
  const sameMinutesVersions = minutesItems.filter((item) => item.title === targetItem.title);
  const highestVersion = Math.max(getMinutesVersionNumber(targetItem), ...sameMinutesVersions.map(getMinutesVersionNumber));
  return `v${highestVersion + 1}`;
}

function findScheduleForMinutesItem(item, scheduleItems) {
  return scheduleItems.find((scheduleItem) => scheduleItem.title === item.sessionTitle);
}

function buildUploadedMinutesItem(form, delegation, scheduleItems, currentCount, versionTarget = null, minutesItems = []) {
  const selectedSession = scheduleItems.find((item) => item.id === form.sessionId);
  const extension = form.fileName.split(".").pop()?.toUpperCase() || "PDF";
  const title = versionTarget ? versionTarget.title : form.title || "Biên bản mới";
  const version = versionTarget ? getNextMinutesVersion(versionTarget, minutesItems) : `v${currentCount + 1}`;
  const sessionTitle = selectedSession?.title || versionTarget?.sessionTitle || "Chưa gắn buổi";

  return {
    id: `minute-${delegation.id}-uploaded-${Date.now()}`,
    title,
    version,
    fileType: extension,
    sessionTitle,
    uploadedBy: delegation.ownerName || "Nguyễn Văn A",
    uploadedAt: "Vừa xong",
    description: form.description,
    order: currentCount + 1,
  };
}
function buildMinutesItems(delegation) {
  if (delegation.minutesItems?.length) {
    return delegation.minutesItems.map((item, index) => ({
      ...item,
      order: index + 1,
    }));
  }

  const scheduleItems = delegation.scheduleItems || [];
  const templates = scheduleItems.length ? scheduleItems.slice(0, 3) : [{ title: "Biên bản họp đón đoàn", updatedAt: delegation.createdAt || "15/01/2026 21:30" }];

  return templates.map((item, index) => ({
    id: `minute-${delegation.id}-${index + 1}`,
    title: index === 0 ? "Biên bản họp đón đoàn" : index === 1 ? "Biên bản khảo sát KCN" : `Biên bản làm việc ${index + 1}`,
    version: `v${index + 1}`,
    fileType: index % 2 === 0 ? "PDF" : "DOCX",
    sessionTitle: item.title,
    uploadedBy: index % 2 === 0 ? delegation.ownerName || "Nguyễn Văn A" : "Trần Thị B",
    uploadedAt: item.updatedAt || delegation.createdAt || "15/01/2026 21:30",
    order: index + 1,
  }));
}
function buildSessionDetail(session, delegation) {
  const [startTime = "09:00", endTime = "11:30"] = (session.timeLabel || "09:00 - 11:30").split(" - ");
  const attendees = (delegation.participantMembers?.length ? delegation.participantMembers : buildParticipantMembers(4)).slice(0, 4);

  return {
    delegationTitle: delegation.title || delegation.primaryPartner,
    sessionTitle: session.title,
    startDate: session.dateLabel,
    endDate: session.dateLabel,
    startTime,
    endTime,
    location: session.location,
    hostUnit: session.owner || delegation.organization || delegation.department,
    chairPerson: delegation.ownerName || "Nguyễn Văn An",
    attendees,
    createdBy: delegation.ownerName || "Nguyễn Văn An",
    createdAt: session.updatedAt || delegation.createdAt,
    updatedBy: delegation.ownerName || "Nguyễn Văn An",
    updatedAt: session.updatedAt || delegation.createdAt,
    noteSections: [
      {
        title: "Mục tiêu buổi làm việc",
        body: session.note || "Trao đổi mục tiêu chính, rà soát các đầu việc chuẩn bị và thống nhất thành phần tham dự.",
      },
      {
        title: "Nội dung làm việc theo thời gian",
        body: `${startTime} - ${endTime}: ${session.title}. Tập trung trao đổi theo các nội dung ưu tiên của đoàn và đơn vị chủ trì.`,
      },
      {
        title: "Kết quả kỳ vọng",
        body: "Thống nhất đầu mối phối hợp, ghi nhận các nội dung cần theo dõi tiếp theo và cập nhật tiến độ sau buổi làm việc.",
      },
    ],
  };
}

function formatActionItemDeadline(dateValue, fallback) {
  if (!dateValue) return fallback || "Chưa cập nhật";
  const [year, month, day] = dateValue.split("-");
  if (!year || !month || !day) return fallback || dateValue;
  return `${day}/${month}/${year}`;
}

function buildDelegationActionItems(delegation) {
  if (delegation.actionItems?.length) {
    return delegation.actionItems.map((item, index) => ({
      id: item.id || `action-${delegation.id}-${index + 1}`,
      order: index + 1,
      ...item,
    }));
  }

  const owners = delegation.participantMembers?.length
    ? delegation.participantMembers.map((member) => member.name)
    : [delegation.ownerName || "Nguyễn Văn A"];
  const baseDeadline = delegation.endDate || delegation.startDate || "";
  const scheduleItems = delegation.scheduleItems?.length
    ? delegation.scheduleItems
    : [
      {
        id: "session-overview",
        title: "Phiên làm việc tổng quan với đoàn",
        owner: delegation.organization || delegation.department || "IPA Đà Nẵng",
        status: "upcoming",
      },
    ];

  return scheduleItems.flatMap((session, sessionIndex) => {
    const templates = [
      {
        title: `Chuẩn bị tài liệu cho "${session.title}"`,
        priority: sessionIndex === 0 ? "Khẩn cấp" : "Cao",
        status: ACTION_ITEM_STATUS_BY_SCHEDULE_STATUS[session.status] || "Chưa thực hiện",
        owner: owners[sessionIndex % owners.length],
        dueDate: formatActionItemDeadline(delegation.startDate, baseDeadline),
      },
      {
        title: `Xác nhận thành phần tham dự buổi "${session.title}"`,
        priority: "Bình thường",
        status: session.status === "completed" ? "Hoàn thành" : "Đang thực hiện",
        owner: owners[(sessionIndex + 1) % owners.length],
        dueDate: formatActionItemDeadline(delegation.startDate, baseDeadline),
      },
    ];

    return templates.map((template, templateIndex) => ({
      id: `${delegation.id}-action-${sessionIndex + 1}-${templateIndex + 1}`,
      code: `AI-${String(sessionIndex * templates.length + templateIndex + 21).padStart(5, "0")}`,
      order: sessionIndex * templates.length + templateIndex + 1,
      sessionTitle: session.title,
      delegationName: delegation.primaryPartner || delegation.title,
      unit: session.owner || delegation.organization || delegation.department || "IPA Đà Nẵng",
      assignedBy: "Lê Sỹ Thao",
      assignedAt: `17:${30 + ((sessionIndex + templateIndex) % 3) * 5} 13/01/2026`,
      createdAt: `15:0${(sessionIndex + templateIndex) % 6} 10/01/2026`,
      updatedAt: `17:${30 + ((sessionIndex + templateIndex) % 4) * 5} 15/01/2026`,
      completedAt: template.status === "Hoàn thành" ? "09:30 18/02/2026" : "--",
      cancelReason: template.status === "Bị từ chối" ? "Điều chỉnh theo kế hoạch làm việc mới" : "--",
      description: `Chuẩn bị báo cáo chi tiết cho đầu việc "${template.title}" phục vụ buổi "${session.title}". Cần phối hợp với các đơn vị liên quan và cập nhật tiến độ thường xuyên trước hạn xử lý.`,
      comments: [
        {
          id: `${delegation.id}-comment-${sessionIndex + 1}-${templateIndex + 1}-1`,
          author: template.owner,
          initials: template.owner
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase(),
          time: "16:30 12/01/2026",
          message: "Đã bắt đầu thực hiện báo cáo. Dự kiến hoàn thành phần phân tích trước ngày 15/02.",
          canReply: true,
        },
        {
          id: `${delegation.id}-comment-${sessionIndex + 1}-${templateIndex + 1}-2`,
          author: template.owner,
          initials: template.owner
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase(),
          time: "21:15 13/01/2026",
          message: "@Trần Thị B Anh có thể hỗ trợ em về số liệu đầu tư của các dự án trước không ạ?",
          canReply: true,
        },
        {
          id: `${delegation.id}-comment-${sessionIndex + 1}-${templateIndex + 1}-3`,
          author: "Trần Thị B",
          initials: "TT",
          time: "22:00 13/01/2026",
          message: "Được, anh sẽ gửi file dữ liệu cho em trong chiều nay.",
          canReply: false,
        },
        {
          id: `${delegation.id}-comment-${sessionIndex + 1}-${templateIndex + 1}-4`,
          author: template.owner,
          initials: template.owner
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase(),
          time: "23:30 13/01/2026",
          message: "Đã nhận được dữ liệu. Cảm ơn anh!",
          canReply: false,
        },
        {
          id: `${delegation.id}-comment-${sessionIndex + 1}-${templateIndex + 1}-5`,
          author: template.owner,
          initials: template.owner
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase(),
          time: "17:45 15/01/2026",
          message: "Đã hoàn thành 70% báo cáo. Đang chờ phản hồi từ đối tác về một số vấn đề kỹ thuật.",
          canReply: true,
        },
      ],
      history: [
        {
          id: `${delegation.id}-history-${sessionIndex + 1}-${templateIndex + 1}-1`,
          actor: template.owner,
          time: "16:00 12/01/2026",
          label: "Trạng thái:",
          from: "Chưa thực hiện",
          to: "Đang thực hiện",
        },
        {
          id: `${delegation.id}-history-${sessionIndex + 1}-${templateIndex + 1}-2`,
          actor: "Trần Thị B",
          time: "18:20 14/01/2026",
          label: "Hạn xử lý:",
          from: formatActionItemDeadline(delegation.startDate, baseDeadline),
          to: template.dueDate,
        },
        {
          id: `${delegation.id}-history-${sessionIndex + 1}-${templateIndex + 1}-3`,
          actor: `${delegation.ownerName || "Nguyễn Văn A"} đã phân công công việc cho ${template.owner}`,
          time: "18:20 14/01/2026",
        },
      ],
      overdue: !["Hoàn thành", "Bị từ chối"].includes(template.status),
      ...template,
    }));
  });
}

function buildDelegationDocuments(delegation) {
  if (delegation.documents?.length) {
    return delegation.documents.map((item, index) => ({
      id: item.id || `doc-${delegation.id}-${index + 1}`,
      ...item,
    }));
  }

  const isActiveDelegation = delegation.status === "active";
  const activeSessionTitles = [
    "Buổi gặp mặt và giới thiệu chương trình làm việc",
    "Thảo luận về chính sách ưu đãi và hỗ trợ nhà đầu tư",
    "Buổi cam kết và ký hợp đồng",
  ];
  const sessionTitles = isActiveDelegation
    ? activeSessionTitles
    : delegation.scheduleItems?.length
      ? delegation.scheduleItems.map((item) => item.title)
      : ["Buổi gặp mặt và giới thiệu chương trình làm việc"];
  const owners = isActiveDelegation
    ? ["Nguyễn Văn A", "Trần Thị B"]
    : delegation.participantMembers?.length
    ? delegation.participantMembers.map((member) => member.name)
    : [delegation.ownerName || "Nguyễn Văn A", "Trần Thị B"];
  const templates = [
    {
      fileName: "bang-phan-tich-tai-chinh-du-an-kcn.pdf",
      title: "Bảng phân tích tài chính dự án KCN",
      shortDescription: "Bảng phân tích tài chính dự án KCN",
      description: "Chương trình chi tiết buổi làm việc với đoàn",
      type: "pdf",
    },
    {
      fileName: "ban-trinh-bay-chinh-sach-uu-dai.pptx",
      title: "Bản trình bày về chính sách ưu đãi",
      shortDescription: "Bản trình bày về chính sách ưu đãi đầu tư",
      description: "Slide giới thiệu các chính sách ưu đãi và hỗ trợ nhà đầu tư tại khu công nghiệp",
      type: "ppt",
    },
    {
      fileName: "danh-sach-du-kien-nguoi-tham-du.xlsx",
      title: "Danh sách dự kiến người tham dự",
      shortDescription: "Danh sách dự kiến người tham dự",
      description: "Danh sách ban lãnh đạo và các bộ phận tham dự buổi làm việc",
      type: "xls",
    },
  ];

  return Array.from({ length: isActiveDelegation ? 50 : 5 }, (_, index) => {
    const templateIndex = isActiveDelegation ? (index === 0 ? 0 : ((index - 1) % 2) + 1) : index % templates.length;
    const template = templates[templateIndex];
    const meeting = sessionTitles[templateIndex % sessionTitles.length];
    const uploader = isActiveDelegation ? owners[templateIndex === 1 ? 1 : 0] : owners[index % owners.length];

    return {
      id: `doc-${delegation.id}-${index + 1}`,
      fileName: template.fileName,
      shortDescription: template.shortDescription,
      description: template.description,
      meeting,
      uploader,
      type: template.type,
    };
  });
}

function buildDocumentVersionHistory(item, delegation, documents) {
  const sameMeetingDocuments = documents
    .filter((document) => document.id !== item.id && document.meeting === item.meeting)
    .slice(0, 2);

  const currentSizeByType = {
    pdf: "2.4 MB",
    ppt: "5.8 MB",
    xls: "1.1 MB",
  };
  const fileTypeLabel = (item.type || "pdf").toUpperCase();

  return [
    {
      id: item.id,
      version: "v3",
      fileName: item.fileName,
      fileType: fileTypeLabel,
      size: item.fileSize || currentSizeByType[item.type] || "2.1 MB",
      uploadedBy: item.uploader,
      uploadedAt: item.uploadedAt || "14:20 10/04/2026",
      summary: item.description || item.shortDescription || "Bản tài liệu đã cập nhật đầy đủ nội dung làm việc mới nhất.",
      isCurrent: true,
    },
    ...sameMeetingDocuments.map((document, index) => ({
      id: `${item.id}-version-${index + 1}`,
      version: `v${2 - index}`,
      fileName: document.fileName,
      fileType: (document.type || "pdf").toUpperCase(),
      size: document.fileSize || (document.type === "ppt" ? "5.2 MB" : document.type === "xls" ? "980 KB" : "2.0 MB"),
      uploadedBy: document.uploader,
      uploadedAt: document.uploadedAt || `1${8 - index}:30 0${7 - index}/04/2026`,
      summary: document.description || document.shortDescription || "Phiên bản trước đó để đối chiếu thay đổi.",
      isCurrent: false,
    })),
  ];
}

function buildDelegationDocumentDetail(item, delegation, documents) {
  const versions = buildDocumentVersionHistory(item, delegation, documents);
  const activeSession = delegation.scheduleItems?.find((session) => session.title === item.meeting) || delegation.scheduleItems?.[0];
  const currentVersion = versions[0];

  return {
    title: item.fileName,
    subtitle: item.shortDescription || "Chi tiết tài liệu",
    versions,
    fileInfo: {
      fileName: item.fileName,
      fileType: currentVersion.fileType,
      size: currentVersion.size,
      uploadedBy: currentVersion.uploadedBy,
      uploadedAt: currentVersion.uploadedAt,
      description: item.description || item.shortDescription || "Tài liệu được dùng trong quá trình chuẩn bị và theo dõi buổi làm việc của đoàn.",
    },
    documentInfo: {
      title: item.shortDescription || item.fileName.replace(/\.[^.]+$/, ""),
      sessionTitle: activeSession?.title || item.meeting || "Chưa gắn buổi làm việc",
      sessionDate: activeSession?.dateLabel || delegation.dateRange || "Chưa cập nhật",
      delegationTitle: delegation.primaryPartner || delegation.title || "Đoàn công tác",
      totalVersions: versions.length,
    },
    preview: {
      heading: item.shortDescription || "TÀI LIỆU LÀM VIỆC",
      fileType: currentVersion.fileType,
      delegationTitle: delegation.primaryPartner || delegation.title || "Đoàn công tác",
      sessionTitle: activeSession?.title || item.meeting || "Buổi làm việc liên quan",
      sessionMeta: `${activeSession?.dateLabel || delegation.dateRange || "10/04/2026"} • ${activeSession?.location || "Phòng họp tầng 3"}`,
      summary: item.description || "Tài liệu tổng hợp nội dung, đầu việc và các thông tin cần chuẩn bị cho buổi làm việc với đoàn.",
      highlights: [
        "Mục tiêu và nội dung chính cần trao đổi với đoàn",
        "Thông tin chuẩn bị của các đơn vị tham gia",
        "Danh sách tài liệu đính kèm và đầu mối phụ trách",
      ],
      notes: [
        `Đơn vị chủ trì: ${activeSession?.owner || delegation.organization || delegation.department || "IPA Đà Nẵng"}`,
        `Người phụ trách cập nhật: ${item.uploader || delegation.ownerName || "Nguyễn Văn A"}`,
        `Phiên bản hiện tại: ${currentVersion.version} - ${currentVersion.size}`,
      ],
    },
  };
}

function buildDelegationProgressEntries(delegation) {
  if (delegation.progressEntries?.length) {
    return delegation.progressEntries.map((entry, index) => ({
      id: entry.id || `progress-${delegation.id}-${index + 1}`,
      ...entry,
    }));
  }

  const partners = delegation.partners?.length
    ? delegation.partners.map((partner) => partner.name)
    : [delegation.primaryPartner || delegation.title || "Đối tác"];
  const scheduleItems = delegation.scheduleItems || [];
  const actionItems = buildDelegationActionItems(delegation);
  const summary = delegation.summary || "Đoàn đã trao đổi các định hướng hợp tác và nhu cầu hỗ trợ đầu tư tại địa phương.";

  return [
    {
      id: `progress-${delegation.id}-1`,
      status: "Đang đánh giá",
      statusClassName: "delegation-progress-log__status--review",
      iconClassName: "delegation-progress-log__node--review",
      author: delegation.ownerName || "Nguyễn Văn A",
      time: "08/01/2026 21:30",
      discussion: summary,
      nextStep: `Chuẩn bị ${actionItems[0]?.title?.toLowerCase() || "tài liệu follow-up"} và gửi cho đoàn trong tuần tới. Sắp xếp buổi trao đổi với ${delegation.organization || delegation.department || "đơn vị chủ trì"} để chốt đầu mối phối hợp.`,
      partners,
    },
    {
      id: `progress-${delegation.id}-2`,
      status: "Ký MOU",
      statusClassName: "delegation-progress-log__status--mou",
      iconClassName: "delegation-progress-log__node--mou",
      author: delegation.participantMembers?.[1]?.name || "Trần Thị B",
      time: "05/01/2026 17:15",
      discussion: `Hoàn tất đàm phán các điều khoản hợp tác cho ${delegation.primaryPartner || "đoàn đối tác"}. Hai bên đã xác nhận nội dung dự thảo và thống nhất quy trình rà soát nội bộ.`,
      nextStep: `Theo dõi tiến độ phê duyệt nội bộ và chuẩn bị nội dung cho ${scheduleItems[0]?.title?.toLowerCase() || "buổi làm việc tiếp theo"} trước khi ký chính thức.`,
      partners,
    },
    {
      id: `progress-${delegation.id}-3`,
      status: "Đã liên hệ",
      statusClassName: "delegation-progress-log__status--contacted",
      iconClassName: "delegation-progress-log__node--contacted",
      author: delegation.ownerName || "Nguyễn Văn A",
      time: "20/12/2025 16:00",
      discussion: `Lần tiếp xúc đầu tiên với đoàn ${delegation.primaryPartner || "đối tác"}. Đoàn bày tỏ quan tâm đến việc mở rộng hoạt động tại Việt Nam và đề nghị chia sẻ thêm thông tin về môi trường đầu tư.`,
      nextStep: `Chuẩn bị tài liệu về chính sách ưu đãi, cơ sở hạ tầng và gửi trước ngày ${delegation.startDate || "15/02/2026"} để đoàn nghiên cứu.`,
      partners,
    },
  ];
}

function createProgressEntryForm() {
  return {
    partnerIds: [],
    stage: "",
    discussion: "",
    nextStep: "",
  };
}

function buildProgressEntryFromForm(form, delegation) {
  const partnerLookup = new Map((delegation.partners || []).map((partner) => [partner.name, partner.name]));
  const selectedPartners = form.partnerIds
    .map((item) => partnerLookup.get(item) || item)
    .filter(Boolean);
  const stageMeta = {
    "Đang đánh giá": {
      statusClassName: "delegation-progress-log__status--review",
      iconClassName: "delegation-progress-log__node--review",
    },
    "Ký MOU": {
      statusClassName: "delegation-progress-log__status--mou",
      iconClassName: "delegation-progress-log__node--mou",
    },
    "Đã liên hệ": {
      statusClassName: "delegation-progress-log__status--contacted",
      iconClassName: "delegation-progress-log__node--contacted",
    },
  };
  const meta = stageMeta[form.stage] || stageMeta["Đang đánh giá"];

  return {
    id: `progress-${delegation.id}-created-${Date.now()}`,
    status: form.stage,
    author: delegation.ownerName || "Nguyễn Văn A",
    time: "Vừa xong",
    discussion: form.discussion.trim(),
    nextStep: form.nextStep.trim() || "Chưa cập nhật bước tiếp theo.",
    partners: selectedPartners.length ? selectedPartners : [delegation.primaryPartner || delegation.title || "Đối tác"],
    ...meta,
  };
}

function ScheduleCard({ item, onOpenDetail, onEdit, onDelete }) {
  const statusMeta = SCHEDULE_ITEM_META[item.status] || SCHEDULE_ITEM_META.upcoming;

  return (
    <article className="delegation-schedule-card delegation-schedule-card--interactive" onClick={() => onOpenDetail(item)}>
      <div className="delegation-schedule-card__drag">
        <Icon name="grip-vertical" className="delegation-schedule-card__drag-icon" />
      </div>

      <div className="delegation-schedule-card__order">{item.order}</div>

      <div className="delegation-schedule-card__content">
        <div className="delegation-schedule-card__title-row">
          <h3>{item.title}</h3>
          <span className={`delegation-schedule-card__status ${statusMeta.className}`}>{statusMeta.label}</span>
        </div>

        <p className="delegation-schedule-card__time">{`${item.dateLabel} • ${item.timeLabel}`}</p>

        <div className="delegation-schedule-card__location">
          <Icon name="map-pin" className="delegation-schedule-card__pin" />
          <span>{item.location}</span>
        </div>

        <span className="delegation-schedule-card__owner">{item.owner}</span>
        <p className="delegation-schedule-card__note">{`Ghi chú: ${item.note}`}</p>
        <p className="delegation-schedule-card__updated">{`Cập nhật lần cuối lúc ${item.updatedAt}`}</p>
      </div>

      <div className="delegation-schedule-card__actions" onClick={(event) => event.stopPropagation()}>
        <button type="button" aria-label="Chỉnh sửa buổi làm việc" onClick={() => onEdit?.(item)}>
          <Icon name="edit-2" className="delegation-schedule-card__action-icon" />
        </button>
        <button type="button" aria-label="Xóa buổi làm việc" onClick={() => onDelete?.(item)}>
          <Icon name="trash-2" className="delegation-schedule-card__action-icon delegation-schedule-card__action-icon--danger" />
        </button>
      </div>
    </article>
  );
}

function ScheduleFormDrawer({ title, form, meta, submitLabel, showSecondaryAction, onChange, onClose, onSubmit }) {
  return (
    <div className="delegation-schedule-drawer__backdrop" role="presentation" onClick={onClose}>
      <aside className="delegation-schedule-drawer" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
        <div className="delegation-schedule-drawer__header">
          <h2>{title}</h2>
          <button type="button" aria-label="Đóng popup" onClick={onClose}>
            <Icon name="x" className="delegation-schedule-drawer__close-icon" />
          </button>
        </div>

        <div className="delegation-schedule-drawer__body">
          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Tiêu đề buổi làm việc *</span>
            <div className="delegation-schedule-form-input">
              <input value={form.title} onChange={(event) => onChange("title", event.target.value)} placeholder="Ví dụ: Làm việc với Sở KH&ĐT" />
            </div>
          </label>

          <div className="delegation-schedule-form-grid">
            <label className="delegation-schedule-form-field">
              <span>Ngày bắt đầu *</span>
              <div className="delegation-schedule-form-input">
                <input type="date" value={form.startDate} onChange={(event) => onChange("startDate", event.target.value)} />
              </div>
            </label>
            <label className="delegation-schedule-form-field">
              <span>Ngày kết thúc *</span>
              <div className="delegation-schedule-form-input">
                <input type="date" value={form.endDate} onChange={(event) => onChange("endDate", event.target.value)} />
              </div>
            </label>
          </div>

          <div className="delegation-schedule-form-grid">
            <label className="delegation-schedule-form-field">
              <span>Giờ bắt đầu *</span>
              <div className="delegation-schedule-form-input">
                <input type="time" value={form.startTime} onChange={(event) => onChange("startTime", event.target.value)} />
              </div>
            </label>
            <label className="delegation-schedule-form-field">
              <span>Giờ kết thúc *</span>
              <div className="delegation-schedule-form-input">
                <input type="time" value={form.endTime} onChange={(event) => onChange("endTime", event.target.value)} />
              </div>
            </label>
          </div>

          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Địa điểm *</span>
            <div className="delegation-schedule-form-input">
              <input value={form.location} onChange={(event) => onChange("location", event.target.value)} placeholder="Trụ sở UBND TP. Đà Nẵng" />
            </div>
          </label>

          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Đơn vị chủ trì *</span>
            <div className="delegation-schedule-form-select">
              <select value={form.hostUnit} onChange={(event) => onChange("hostUnit", event.target.value)}>
                <option value="">-- Chọn đơn vị --</option>
                {HOST_UNIT_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <Icon name="chevron-down" className="delegation-schedule-form-select__icon" />
            </div>
          </label>

          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Người chủ trì buổi làm việc *</span>
            <div className="delegation-schedule-form-select">
              <select value={form.chairPerson} onChange={(event) => onChange("chairPerson", event.target.value)}>
                <option value="">-- Chọn người chủ trì --</option>
                {CHAIR_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <Icon name="chevron-down" className="delegation-schedule-form-select__icon" />
            </div>
          </label>

          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Ban giám đốc tham dự</span>
            <div className="delegation-schedule-form-select">
              <select value={form.executives} onChange={(event) => onChange("executives", event.target.value)}>
                <option value="">Chưa chọn thành viên</option>
                {EXECUTIVE_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
              <Icon name="chevron-down" className="delegation-schedule-form-select__icon" />
            </div>
          </label>

          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Thành viên tham dự</span>
            <small>Mặc định: tất cả thành viên thuộc đơn vị chủ trì</small>
            <div className="delegation-editor-multiselect">
              <div className="delegation-editor-multiselect__chips">
                {(form.attendees || []).map((attendee) => (
                  <span key={attendee} className="delegation-editor-chip">
                    <span>{attendee}</span>
                    <button type="button" aria-label={`Xóa ${attendee}`} onClick={() => onChange("attendees", form.attendees.filter(a => a !== attendee))}>
                      <Icon name="x" className="delegation-editor-inline-icon" style={{ width: 12, height: 12 }} />
                    </button>
                  </span>
                ))}
                {!(form.attendees?.length) ? (
                  <span className="delegation-editor-multiselect__placeholder">Chưa chọn thành viên</span>
                ) : null}
              </div>
              <div className="delegation-editor-multiselect__select-wrap">
                <select
                  value=""
                  onChange={(event) => {
                    const val = event.target.value;
                    if (val && !(form.attendees || []).includes(val)) {
                      onChange("attendees", [...(form.attendees || []), val]);
                    }
                  }}
                >
                  <option value="">-- Chọn thêm --</option>
                  {ATTENDEE_OPTIONS.filter((option) => !(form.attendees || []).includes(option)).map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <Icon name="chevron-down" className="delegation-editor-inline-icon" />
              </div>
            </div>
          </label>

          <label className="delegation-schedule-form-field delegation-schedule-form-field--full">
            <span>Ghi chú</span>
            <div className="delegation-schedule-form-textarea">
              <textarea rows="4" value={form.note} onChange={(event) => onChange("note", event.target.value)} placeholder="Nhập ghi chú cho buổi làm việc..." />
            </div>
          </label>

          {meta ? (
            <div className="delegation-schedule-drawer__meta">
              <div><span>Người tạo:</span><strong>Lê Sỹ Thao</strong></div>
              <div><span>Tạo lúc:</span><strong>{meta.createdAt}</strong></div>
              <div><span>Cập nhật lúc:</span><strong>{meta.updatedAt}</strong></div>
            </div>
          ) : null}
        </div>

        <div className="delegation-schedule-drawer__footer">
          <button className="delegation-schedule-drawer__button" type="button" onClick={onClose}>Hủy</button>
          {showSecondaryAction ? (
            <button className="delegation-schedule-drawer__button delegation-schedule-drawer__button--muted" type="button">Lưu & tạo tiếp</button>
          ) : null}
          <button className="delegation-schedule-drawer__button delegation-schedule-drawer__button--primary delegation-schedule-drawer__button--solid" type="button" onClick={onSubmit}>{submitLabel}</button>
        </div>
      </aside>
    </div>
  );
}
function CopyDrawerStepIndicator({ activeStep }) {
  return (
    <div className="delegation-copy-drawer__steps" aria-label={`Bước ${activeStep} / 2`}>
      <span className={`delegation-copy-drawer__step${activeStep === 1 ? " delegation-copy-drawer__step--active" : ""}`}>Bước 1</span>
      <Icon name="chevron-right" className="delegation-copy-drawer__step-icon" />
      <span className={`delegation-copy-drawer__step${activeStep === 2 ? " delegation-copy-drawer__step--active" : ""}`}>Bước 2</span>
    </div>
  );
}

function CopySourceDrawer({ query, onQueryChange, sources, selectedSourceId, onSelectSource, onClose, onContinue }) {
  const selectedSource = sources.find((item) => item.id === selectedSourceId);

  return (
    <div className="delegation-schedule-drawer__backdrop" role="presentation" onClick={onClose}>
      <aside className="delegation-schedule-drawer delegation-copy-drawer" role="dialog" aria-modal="true" aria-label="Sao chép lịch trình từ đoàn khác" onClick={(event) => event.stopPropagation()}>
        <div className="delegation-schedule-drawer__header">
          <div>
            <h2>Sao chép lịch trình từ đoàn khác</h2>
            <CopyDrawerStepIndicator activeStep={1} />
          </div>
          <button type="button" aria-label="Đóng popup" onClick={onClose}>
            <Icon name="x" className="delegation-schedule-drawer__close-icon" />
          </button>
        </div>

        <div className="delegation-schedule-drawer__body delegation-copy-drawer__body">
          <label className="delegation-copy-search">
            <span>Tìm kiếm đoàn nguồn</span>
            <div className="delegation-schedule-form-input delegation-copy-search__input">
              <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Tìm theo mã đoàn, tên đoàn hoặc đối tác" />
            </div>
          </label>

          <div className="delegation-copy-source-list">
            {sources.length ? sources.map((source) => {
              const isActive = source.id === selectedSourceId;
              return (
                <button key={source.id} className={`delegation-copy-source-card${isActive ? " delegation-copy-source-card--active" : ""}`} type="button" onClick={() => onSelectSource(source)}>
                  <div className="delegation-copy-source-card__top">
                    <strong>{source.id}</strong>
                    <span className="delegation-copy-source-card__badge">{`${source.scheduleItems.length} buổi`}</span>
                  </div>
                  <h3>{source.primaryPartner}</h3>
                  <p>{source.dateRange}</p>
                  <div className="delegation-copy-source-card__bottom">
                    <span>{source.organization || source.department}</span>
                    <Icon name="chevron-right" className="delegation-copy-source-card__icon" />
                  </div>
                </button>
              );
            }) : <div className="delegation-copy-empty"><p>Không tìm thấy đoàn nguồn phù hợp.</p></div>}
          </div>

          {selectedSource ? <div className="delegation-copy-selection-note"><span>Đoàn đã chọn</span><strong>{`${selectedSource.id} - ${selectedSource.primaryPartner}`}</strong></div> : null}
        </div>

        <div className="delegation-schedule-drawer__footer delegation-copy-drawer__footer">
          <button className="delegation-schedule-drawer__button" type="button" onClick={onClose}>Hủy</button>
          <button className={`delegation-schedule-drawer__button delegation-schedule-drawer__button--primary${selectedSource ? "" : " delegation-schedule-drawer__button--disabled"}`} type="button" disabled={!selectedSource} onClick={onContinue}>Thực hiện sao chép</button>
        </div>
      </aside>
    </div>
  );
}

function CopyPreviewDrawer({ targetDelegation, sourceDelegation, selectedItemIds, onToggleItem, options, onToggleOption, onBack, onClose, onSubmit }) {
  return (
    <div className="delegation-schedule-drawer__backdrop" role="presentation" onClick={onClose}>
      <aside className="delegation-schedule-drawer delegation-copy-drawer" role="dialog" aria-modal="true" aria-label="Copy lịch trình từ đoàn khác" onClick={(event) => event.stopPropagation()}>
        <div className="delegation-schedule-drawer__header">
          <div>
            <h2>Copy lịch trình từ đoàn khác</h2>
            <CopyDrawerStepIndicator activeStep={2} />
          </div>
          <button type="button" aria-label="Đóng popup" onClick={onClose}>
            <Icon name="x" className="delegation-schedule-drawer__close-icon" />
          </button>
        </div>

        <div className="delegation-schedule-drawer__body delegation-copy-drawer__body">
          <section className="delegation-copy-summary">
            <div><span>Nguồn sao chép</span><strong>{sourceDelegation.id}</strong></div>
            <div><span>Đối tác</span><strong>{sourceDelegation.primaryPartner}</strong></div>
            <div><span>Thời gian</span><strong>{sourceDelegation.dateRange}</strong></div>
            <div><span>Đoàn hiện tại</span><strong>{targetDelegation.id}</strong></div>
          </section>

          <section className="delegation-copy-preview-section">
            <div className="delegation-copy-preview-section__header">
              <h3>Danh sách buổi làm việc</h3>
              <span>{`${selectedItemIds.length}/${sourceDelegation.scheduleItems.length} buổi đã chọn`}</span>
            </div>

            <div className="delegation-copy-preview-list">
              {sourceDelegation.scheduleItems.map((item) => {
                const checked = selectedItemIds.includes(item.id);
                return (
                  <label key={item.id} className={`delegation-copy-preview-card${checked ? " delegation-copy-preview-card--active" : ""}`}>
                    <input type="checkbox" checked={checked} onChange={() => onToggleItem(item.id)} />
                    <div className="delegation-copy-preview-card__content">
                      <strong>{item.title}</strong>
                      <span>{`${item.dateLabel} • ${item.timeLabel}`}</span>
                      <span>{item.location}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="delegation-copy-preview-section">
            <div className="delegation-copy-preview-section__header"><h3>Tùy chọn copy</h3></div>
            <div className="delegation-copy-option-list">
              {COPY_OPTION_ITEMS.map((option) => (
                <label key={option.key} className="delegation-copy-option-row">
                  <input type="checkbox" checked={Boolean(options[option.key])} onChange={() => onToggleOption(option.key)} />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="delegation-schedule-drawer__footer delegation-copy-drawer__footer delegation-copy-drawer__footer--split">
          <button className="delegation-schedule-drawer__button" type="button" onClick={onBack}>Quay lại</button>
          <div className="delegation-copy-drawer__footer-actions">
            <button className="delegation-schedule-drawer__button" type="button" onClick={onClose}>Hủy</button>
            <button className={`delegation-schedule-drawer__button delegation-schedule-drawer__button--primary${selectedItemIds.length ? "" : " delegation-schedule-drawer__button--disabled"}`} type="button" disabled={!selectedItemIds.length} onClick={onSubmit}>Thực hiện copy</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
function SessionInfoField({ label, icon, value }) {
  return (
    <div className="delegation-session-field">
      <span>{label}</span>
      <div className="delegation-session-field__value">
        <Icon name={icon} className="delegation-session-field__icon" />
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function ScheduleSessionDetailView({ delegation, session, onBack, onEdit, onDelete }) {
  const detail = buildSessionDetail(session, delegation);
  const statusMeta = SCHEDULE_ITEM_META[session.status] || SCHEDULE_ITEM_META.upcoming;

  return (
    <div className="delegation-session-detail">
      <div className="delegation-session-detail__header">
        <div>
          <button className="delegation-session-detail__back" type="button" onClick={onBack}></button>
          <h2>Xem chi tiết buổi làm việc</h2>
        </div>
        <div className="delegation-session-detail__actions">
          <button className="delegation-schedule-toolbar__button delegation-schedule-toolbar__button--primary" type="button" onClick={() => onEdit(session)}>
            <Icon name="edit-2" className="delegation-schedule-toolbar__icon" />
            <span>Sửa thông tin</span>
          </button>
          <button className="delegation-session-detail__danger" type="button" onClick={() => onDelete?.(session)}>
            <Icon name="trash-2" className="delegation-schedule-toolbar__icon" />
            <span>Xóa</span>
          </button>
        </div>
      </div>

      <section className="delegation-session-hero">
        <div className="delegation-session-hero__text">
          <h3>{detail.sessionTitle}</h3>
          <p>{detail.delegationTitle}</p>
        </div>
        <span className={`delegation-schedule-card__status ${statusMeta.className}`}>{statusMeta.label}</span>
      </section>

      <div className="delegation-session-grid">
        <section className="delegation-session-card delegation-session-card--main">
          <div className="delegation-session-card__title">Thông tin chung</div>
          <div className="delegation-session-info-grid">
            <SessionInfoField label="Đoàn làm việc" icon="briefcase" value={detail.delegationTitle} />
            <SessionInfoField label="Tiêu đề buổi làm việc" icon="note" value={detail.sessionTitle} />
            <SessionInfoField label="Ngày bắt đầu" icon="calendar" value={detail.startDate} />
            <SessionInfoField label="Ngày kết thúc" icon="calendar" value={detail.endDate} />
            <SessionInfoField label="Giờ bắt đầu" icon="clock" value={detail.startTime} />
            <SessionInfoField label="Giờ kết thúc" icon="clock" value={detail.endTime} />
            <div className="delegation-session-field delegation-session-field--full">
              <span>Địa điểm</span>
              <div className="delegation-session-field__value">
                <Icon name="map-pin" className="delegation-session-field__icon" />
                <strong>{detail.location}</strong>
              </div>
            </div>
          </div>
        </section>

        <div className="delegation-session-side">
          <section className="delegation-session-card">
            <div className="delegation-session-card__title">Thông tin điều phối</div>
            <div className="delegation-session-side__stack">
              <SessionInfoField label="Đơn vị chủ trì" icon="briefcase" value={detail.hostUnit} />
              <SessionInfoField label="Người chủ trì buổi làm việc" icon="user-round" value={detail.chairPerson} />
            </div>
          </section>

          <section className="delegation-session-card">
            <div className="delegation-session-card__title-row">
              <span className="delegation-session-card__title">Thành viên tham dự</span>
              <small>{`Tổng số: ${detail.attendees.length} người`}</small>
            </div>
            <div className="delegation-session-attendees">
              {detail.attendees.map((member, index) => (
                <div key={`${member.name}-${index}`} className="delegation-session-attendee">
                  <span className="delegation-session-attendee__index">{index + 1}</span>
                  <strong>{member.name}</strong>
                  {index === 0 ? <span className="delegation-session-attendee__badge">Ban giám đốc</span> : null}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="delegation-session-card delegation-session-note-card">
        <div className="delegation-session-card__title">Ghi chú</div>
        <div className="delegation-session-note-card__body">
          {detail.noteSections.map((section) => (
            <div key={section.title} className="delegation-session-note-card__section">
              <strong>{section.title}</strong>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="delegation-session-meta">
        <div><span>Người tạo:</span><strong>{detail.createdBy}</strong></div>
        <div><span>Tạo lúc:</span><strong>{detail.createdAt}</strong></div>
        <div><span>Người cập nhật:</span><strong>{detail.updatedBy}</strong></div>
        <div><span>Cập nhật gần nhất:</span><strong>{detail.updatedAt}</strong></div>
      </section>
    </div>
  );
}

function ScheduleDeletePrompt({ item, onClose, onDelete }) {
  if (!item) return null;

  return (
    <div className="delegation-review-dialog-backdrop" role="presentation" onClick={onClose}>
      <div
        className="delegation-review-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Xóa lịch trình"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delegation-review-dialog__content">
          <div className="delegation-review-dialog__heading">
            <h2>Xóa lịch trình</h2>
            <p>
              Bạn có chắc chắn muốn xóa lịch trình <strong>{item.title}</strong>? Thao tác này không thể hoàn tác.
            </p>
          </div>
          <div className="delegation-review-dialog__actions">
            <button className="delegation-review-dialog__button delegation-review-dialog__button--secondary" type="button" onClick={onClose}>
              Hủy
            </button>
            <button className="delegation-review-dialog__button delegation-review-dialog__button--cancel" type="button" onClick={() => onDelete(item.id)}>
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScheduleListView({
  delegation,
  scheduleItems,
  pageSize,
  page,
  setPageSize,
  setPage,
  searchQuery,
  onSearchQueryChange,
  statusFilter,
  onStatusFilterChange,
  onOpenDetail,
  onOpenCreate,
  onOpenCopy,
  onEdit,
  onDelete,
}) {
  const totalPages = Math.max(1, Math.ceil(scheduleItems.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return scheduleItems.slice(startIndex, startIndex + pageSize);
  }, [currentPage, pageSize, scheduleItems]);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="delegation-schedule-panel">
      <div className="delegation-schedule-toolbar">
        <div className="delegation-schedule-toolbar__left">
          <button className="delegation-schedule-toolbar__button delegation-schedule-toolbar__button--primary" type="button" onClick={onOpenCreate}>
            <Icon name="plus" className="delegation-schedule-toolbar__icon" />
            <span>Tạo buổi làm việc</span>
          </button>
          <button className="delegation-schedule-toolbar__button" type="button" onClick={onOpenCopy}>
            <Icon name="copy" className="delegation-schedule-toolbar__icon" />
            <span>Sao chép từ đoàn khác</span>
          </button>
        </div>
      </div>
      <div className="delegation-schedule-filters">
        <label className="delegation-schedule-search">
          <Icon name="search" className="delegation-schedule-search__icon" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            placeholder="Nhập từ khóa tìm kiếm..."
            aria-label="Tìm kiếm lịch trình"
          />
        </label>
        <label className="delegation-schedule-filter">
          <select value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} aria-label="Lọc trạng thái lịch trình">
            {SCHEDULE_STATUS_FILTER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <Icon name="chevron-down" className="delegation-schedule-filter__icon" />
        </label>
      </div>

      {scheduleItems.length ? (
        <>
          <div className="delegation-schedule-list">
            {visibleItems.map((item) => <ScheduleCard key={item.id} item={item} onOpenDetail={onOpenDetail} onEdit={onEdit} onDelete={onDelete} />)}
          </div>
          <div className="delegation-schedule-pagination">
            <div className="delegation-schedule-pagination__page-size">
              <span>Hiển thị</span>
              <label className="delegation-schedule-pagination__select">
                <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }}>
                  {SCHEDULE_PAGE_SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size}</option>)}
                </select>
                <Icon name="chevron-down" className="delegation-schedule-pagination__select-icon" />
              </label>
              <span>mục</span>
            </div>
            <div className="delegation-schedule-pagination__controls">
              <button className="delegation-schedule-pagination__nav" type="button" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
                <Icon name="arrow-left" className="delegation-schedule-pagination__nav-icon" />
                <span>Trước</span>
              </button>
              <div className="delegation-schedule-pagination__pages">
                {pageNumbers.map((pageNumber) => <button key={pageNumber} className={`delegation-schedule-pagination__page${pageNumber === currentPage ? " delegation-schedule-pagination__page--active" : ""}`} type="button" onClick={() => setPage(pageNumber)}>{pageNumber}</button>)}
              </div>
              <button className="delegation-schedule-pagination__nav" type="button" disabled={currentPage === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>
                <span>Sau</span>
                <Icon name="chevron-right" className="delegation-schedule-pagination__nav-icon" />
              </button>
            </div>
            <div className="delegation-schedule-pagination__total">{`Tổng: ${scheduleItems.length} mục`}</div>
          </div>
        </>
      ) : (
        <ScheduleListEmpty
          isFiltered={Boolean(searchQuery.trim()) || statusFilter !== "all"}
          onOpenCreate={onOpenCreate}
          onOpenCopy={onOpenCopy}
        />
      )}
    </div>
  );
}
function ScheduleTabContent({ delegation, allDelegations = [] }) {
  const [pageSize, setPageSize] = useState(3);
  const [page, setPage] = useState(1);
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [scheduleForm, setScheduleForm] = useState(createEmptyScheduleForm());
  const [editingScheduleItem, setEditingScheduleItem] = useState(null);
  const [deletingScheduleItem, setDeletingScheduleItem] = useState(null);
  const [scheduleItemsState, setScheduleItemsState] = useState(delegation.scheduleItems || []);
  const [selectedScheduleItem, setSelectedScheduleItem] = useState(null);
  const [isCopyDrawerOpen, setIsCopyDrawerOpen] = useState(false);
  const [copyStep, setCopyStep] = useState(1);
  const [copySearch, setCopySearch] = useState("");
  const [selectedSourceDelegation, setSelectedSourceDelegation] = useState(null);
  const [selectedItemIds, setSelectedItemIds] = useState([]);
  const [copyOptions, setCopyOptions] = useState(createInitialCopyOptions());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    setScheduleItemsState(delegation.scheduleItems || []);
    setSelectedScheduleItem(null);
    setEditingScheduleItem(null);
    setPage(1);
    setIsCreateDrawerOpen(false);
    setIsEditDrawerOpen(false);
    setIsCopyDrawerOpen(false);
    setSearchQuery("");
    setStatusFilter("all");
  }, [delegation]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, statusFilter]);

  const scheduleItems = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    return scheduleItemsState.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!keyword) return true;

      return [
        item.title,
        item.dateLabel,
        item.timeLabel,
        item.location,
        item.owner,
        item.note,
        SCHEDULE_ITEM_META[item.status]?.label,
      ].filter(Boolean).some((value) => value.toLowerCase().includes(keyword));
    });
  }, [scheduleItemsState, searchQuery, statusFilter]);
  const copySources = useMemo(() => {
    const keyword = copySearch.trim().toLowerCase();
    return allDelegations.filter((item) => {
      if (item.id === delegation.id || !item.scheduleItems?.length) return false;
      if (!keyword) return true;
      return [item.id, item.title, item.primaryPartner, item.dateRange].filter(Boolean).some((value) => value.toLowerCase().includes(keyword));
    });
  }, [allDelegations, copySearch, delegation.id]);

  const handleDrawerChange = (field, value) => setScheduleForm((current) => ({ ...current, [field]: value }));
  const handleOpenDrawer = () => { setScheduleForm(createEmptyScheduleForm()); setIsCreateDrawerOpen(true); };
  const handleCloseDrawer = () => setIsCreateDrawerOpen(false);
  const handleDeleteSchedule = (id) => {
    setScheduleItemsState((current) => current.filter((item) => item.id !== id));
    setDeletingScheduleItem(null);
    if (selectedScheduleItem?.id === id) {
      setSelectedScheduleItem(null);
    }
  };
  const handleOpenEditDrawer = (item) => {
    setEditingScheduleItem(item);
    setScheduleForm(createScheduleFormFromItem(item, delegation));
    setIsEditDrawerOpen(true);
  };
  const handleCloseEditDrawer = () => {
    setEditingScheduleItem(null);
    setIsEditDrawerOpen(false);
  };
  const handleSubmitEdit = () => {
    if (!editingScheduleItem) return;
    const nextItem = buildScheduleItemFromForm(editingScheduleItem, scheduleForm, delegation);
    setScheduleItemsState((current) => reorderScheduleItems(current.map((item) => item.id === editingScheduleItem.id ? nextItem : item)));
    if (selectedScheduleItem?.id === editingScheduleItem.id) {
      setSelectedScheduleItem(nextItem);
    }
    handleCloseEditDrawer();
  };
  const resetCopyFlow = () => { setCopyStep(1); setCopySearch(""); setSelectedSourceDelegation(null); setSelectedItemIds([]); setCopyOptions(createInitialCopyOptions()); };
  const handleOpenCopyDrawer = () => { resetCopyFlow(); setIsCopyDrawerOpen(true); };
  const handleCloseCopyDrawer = () => { setIsCopyDrawerOpen(false); resetCopyFlow(); };
  const handleSelectSource = (source) => { setSelectedSourceDelegation(source); setSelectedItemIds(source.scheduleItems.map((item) => item.id)); };
  const handleContinueCopy = () => { if (selectedSourceDelegation) setCopyStep(2); };
  const handleToggleCopyItem = (itemId) => setSelectedItemIds((current) => current.includes(itemId) ? current.filter((value) => value !== itemId) : [...current, itemId]);
  const handleToggleCopyOption = (key) => setCopyOptions((current) => ({ ...current, [key]: !current[key] }));
  const handleSubmitCopy = () => {
    if (!selectedSourceDelegation || !selectedItemIds.length) return;
    const selectedItems = selectedSourceDelegation.scheduleItems.filter((item) => selectedItemIds.includes(item.id));
    const copiedItems = buildCopiedScheduleItems(selectedItems, delegation, copyOptions);
    setScheduleItemsState((current) => reorderScheduleItems([...current, ...copiedItems]));
    setPage(1);
    handleCloseCopyDrawer();
  };

  if (isOverviewOnlyDelegation(delegation)) {
    return (
      <>
        <DelegationTabEmptyState
          {...TAB_EMPTY_STATE.schedule}
          onPrimary={handleOpenDrawer}
          onSecondary={handleOpenCopyDrawer}
        />
        {isCreateDrawerOpen ? <ScheduleFormDrawer title="Tạo buổi làm việc" form={scheduleForm} submitLabel="Lưu" showSecondaryAction onChange={handleDrawerChange} onClose={handleCloseDrawer} onSubmit={handleCloseDrawer} /> : null}
        {isCopyDrawerOpen && copyStep === 1 ? <CopySourceDrawer query={copySearch} onQueryChange={setCopySearch} sources={copySources} selectedSourceId={selectedSourceDelegation?.id} onSelectSource={handleSelectSource} onClose={handleCloseCopyDrawer} onContinue={handleContinueCopy} /> : null}
        {isCopyDrawerOpen && copyStep === 2 && selectedSourceDelegation ? <CopyPreviewDrawer targetDelegation={delegation} sourceDelegation={selectedSourceDelegation} selectedItemIds={selectedItemIds} onToggleItem={handleToggleCopyItem} options={copyOptions} onToggleOption={handleToggleCopyOption} onBack={() => setCopyStep(1)} onClose={handleCloseCopyDrawer} onSubmit={handleSubmitCopy} /> : null}
      </>
    );
  }

  if (!SCHEDULE_ENABLED_STATUSES.includes(delegation.status)) {
    return <ScheduleDisabledState delegation={delegation} />;
  }

  return (
    <>
      {selectedScheduleItem ? (
        <ScheduleSessionDetailView delegation={delegation} session={selectedScheduleItem} onBack={() => setSelectedScheduleItem(null)} onEdit={handleOpenEditDrawer} onDelete={setDeletingScheduleItem} />
      ) : (
        <ScheduleListView
          delegation={delegation}
          scheduleItems={scheduleItems}
          pageSize={pageSize}
          page={page}
          setPageSize={setPageSize}
          setPage={setPage}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onOpenDetail={setSelectedScheduleItem}
          onOpenCreate={handleOpenDrawer}
          onOpenCopy={handleOpenCopyDrawer}
          onEdit={handleOpenEditDrawer}
          onDelete={setDeletingScheduleItem}
        />
      )}

      {isCreateDrawerOpen ? <ScheduleFormDrawer title="Tạo buổi làm việc" form={scheduleForm} submitLabel="Lưu" showSecondaryAction onChange={handleDrawerChange} onClose={handleCloseDrawer} onSubmit={handleCloseDrawer} /> : null}
      {isEditDrawerOpen ? <ScheduleFormDrawer title="Chỉnh sửa buổi làm việc" form={scheduleForm} meta={editingScheduleItem ? { createdAt: editingScheduleItem.createdAt || editingScheduleItem.updatedAt, updatedAt: editingScheduleItem.updatedAt } : null} submitLabel="Lưu" onChange={handleDrawerChange} onClose={handleCloseEditDrawer} onSubmit={handleSubmitEdit} /> : null}
      {isCopyDrawerOpen && copyStep === 1 ? <CopySourceDrawer query={copySearch} onQueryChange={setCopySearch} sources={copySources} selectedSourceId={selectedSourceDelegation?.id} onSelectSource={handleSelectSource} onClose={handleCloseCopyDrawer} onContinue={handleContinueCopy} /> : null}
      {isCopyDrawerOpen && copyStep === 2 && selectedSourceDelegation ? <CopyPreviewDrawer targetDelegation={delegation} sourceDelegation={selectedSourceDelegation} selectedItemIds={selectedItemIds} onToggleItem={handleToggleCopyItem} options={copyOptions} onToggleOption={handleToggleCopyOption} onBack={() => setCopyStep(1)} onClose={handleCloseCopyDrawer} onSubmit={handleSubmitCopy} /> : null}
      {deletingScheduleItem ? (
        <ScheduleDeletePrompt
          item={deletingScheduleItem}
          onClose={() => setDeletingScheduleItem(null)}
          onDelete={handleDeleteSchedule}
        />
      ) : null}
    </>
  );
}

function UploadMinutesModal({ form, scheduleItems, title = "Tải lên biên bản", onChange, onFileChange, onClose, onSubmit }) {
  const isSubmitDisabled = !form.fileName || !form.title.trim();

  return (
    <div className="delegation-minutes-upload__backdrop" role="presentation" onClick={onClose}>
      <div className="delegation-minutes-upload__modal" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
        <div className="delegation-minutes-upload__header">
          <h2>{title}</h2>
          <button type="button" aria-label="Đóng popup" onClick={onClose}>
            <Icon name="x" className="delegation-minutes-upload__close-icon" />
          </button>
        </div>

        <div className="delegation-minutes-upload__body">
          <label className="delegation-minutes-upload__field delegation-minutes-upload__field--file">
            <span>Tệp biên bản *</span>
            <input type="file" accept=".pdf,.doc,.docx" onChange={(event) => onFileChange(event.target.files?.[0])} />
            <div className="delegation-minutes-upload__dropzone">
              <Icon name="upload" className="delegation-minutes-upload__dropzone-icon" />
              <p>Kéo & thả tệp tại đây hoặc</p>
              <strong>Bấm để chọn tệp</strong>
              <small>Hỗ trợ: PDF, DOCX</small>
              <small>Dung lượng tối đa: 20MB</small>
              {form.fileName ? <em>{form.fileName}</em> : null}
            </div>
          </label>

          <label className="delegation-minutes-upload__field">
            <span>Tên biên bản *</span>
            <div className="delegation-schedule-form-input">
              <input value={form.title} onChange={(event) => onChange("title", event.target.value)} placeholder="VD: Biên bản họp đón đoàn" />
            </div>
          </label>

          <label className="delegation-minutes-upload__field">
            <span>Buổi làm việc</span>
            <div className="delegation-schedule-form-select">
              <select value={form.sessionId} onChange={(event) => onChange("sessionId", event.target.value)}>
                <option value="">Chưa gắn buổi</option>
                {scheduleItems.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
              <Icon name="chevron-down" className="delegation-schedule-form-select__icon" />
            </div>
          </label>

          <label className="delegation-minutes-upload__field">
            <span>Mô tả (tùy chọn)</span>
            <div className="delegation-schedule-form-textarea">
              <textarea rows="3" value={form.description} onChange={(event) => onChange("description", event.target.value)} placeholder="Nhập mô tả ngắn gọn về nội dung biên bản..." />
            </div>
          </label>
        </div>

        <div className="delegation-minutes-upload__footer">
          <button className="delegation-minutes-upload__button delegation-minutes-upload__button--secondary" type="button" onClick={onClose}>Hủy</button>
          <button className={`delegation-minutes-upload__button delegation-minutes-upload__button--primary${isSubmitDisabled ? " delegation-minutes-upload__button--disabled" : ""}`} type="button" disabled={isSubmitDisabled} onClick={onSubmit}>Tải lên</button>
        </div>
      </div>
    </div>
  );
}
function buildMinutesVersionHistory(item, delegation, minutesItems) {
  const relatedItems = minutesItems.filter((candidate) => candidate.title === item.title).sort((left, right) => (right.order || 0) - (left.order || 0));

  if (relatedItems.length > 1) {
    return relatedItems.map((candidate, index) => ({
      ...candidate,
      summary: candidate.description || (index === 0 ? "Cập nhật danh sách người tham dự và nội dung kết luận" : "Biên bản ban đầu"),
      isCurrent: candidate.id === item.id,
    }));
  }

  const currentVersionNumber = Number.parseInt(String(item.version || "v1").replace(/[^0-9]/g, ""), 10) || 1;
  const previousVersions = Array.from({ length: Math.max(0, currentVersionNumber - 1) }, (_, index) => {
    const versionNumber = currentVersionNumber - (index + 1);
    return {
      ...item,
      id: `${item.id}-version-${versionNumber}`,
      version: `v${versionNumber}`,
      uploadedAt: versionNumber === 1 ? "15/01/2026 17:15" : item.uploadedAt,
      summary: versionNumber === 1 ? "Biên bản ban đầu" : "Cập nhật lần trước",
      isCurrent: false,
    };
  });

  return [
    {
      ...item,
      summary: item.description || "Cập nhật danh sách người tham dự và nội dung kết luận",
      isCurrent: true,
    },
    ...previousVersions,
  ];
}

function buildMinutesDetail(item, delegation, minutesItems) {
  const versions = buildMinutesVersionHistory(item, delegation, minutesItems);
  const scheduleItems = delegation.scheduleItems || [];
  const linkedSession = scheduleItems.find((session) => session.title === item.sessionTitle) || scheduleItems[0] || null;

  return {
    title: item.title,
    versions,
    fileInfo: {
      uploadedBy: item.uploadedBy,
      uploadedAt: item.uploadedAt,
      description: item.description || "Cập nhật danh sách người tham dự và nội dung kết luận",
    },
    noteInfo: {
      sessionTitle: linkedSession?.title || item.sessionTitle || "Chưa gắn buổi làm việc",
      sessionDate: linkedSession?.dateLabel || delegation.dateRange || "Chưa cập nhật",
      totalVersions: versions.length,
    },
    preview: {
      heading: (item.title || "Biên bản làm việc").toUpperCase(),
      subtitle: delegation.primaryPartner || delegation.title || "Đoàn công tác",
      sessionTitle: linkedSession?.title || item.sessionTitle || "Nội dung làm việc",
      intro: `Vào hồi 9h00 ngày ${linkedSession?.dateLabel || delegation.startDate || "15/01/2026"}, tại ${linkedSession?.location || "phòng họp A - UBND tỉnh"}, diễn ra buổi làm việc giữa ${delegation.organization || delegation.department || "đơn vị chủ trì"} và ${delegation.primaryPartner || "đối tác"}. Nội dung cuộc họp tập trung vào các vấn đề liên quan đến kế hoạch làm việc của đoàn.`,
      attendeesGovernment: [
        `${delegation.ownerName || "Nguyễn Văn A"} - Chủ trì buổi làm việc`,
        "Trần Thị B - Giám đốc Sở KH&ĐT",
        "Lê Văn C - Trưởng phòng Đầu tư nước ngoài",
      ],
      attendeesPartner: [
        "John Smith - CEO",
        "Sarah Johnson - Investment Director",
        "David Lee - Project Manager",
      ],
      discussionItems: [
        {
          title: "1. Báo cáo tình hình dự án",
          body: "Đại diện phía đối tác trình bày báo cáo tổng quan về tiến độ, nhu cầu hỗ trợ và các đề xuất phối hợp cho giai đoạn tiếp theo.",
        },
        {
          title: "2. • ki?n c?a UBND t?nh",
          body: "Đơn vị chủ trì ghi nhận đề xuất của đối tác, thống nhất đầu mối phối hợp và kế hoạch rà soát các nội dung liên quan.",
        },
        {
          title: "3. Các vấn đề cần giải quyết",
          body: "Hoàn thiện hồ sơ chuẩn bị, xác nhận thành phần tham dự và cập nhật timeline các đầu việc sau buổi làm việc.",
        },
      ],
      conclusion: "Hai bên thống nhất tiếp tục duy trì kênh trao đổi thông tin, phối hợp chặt chẽ để triển khai các đầu việc đã thống nhất trong buổi làm việc.",
      signatures: [delegation.ownerName || "Nguyễn Văn A", delegation.primaryPartner || "John Smith"],
    },
  };
}

function MinutesCard({ item, onOpenDetail, onUploadVersion, onEdit, onDelete }) {
  const fileType = String(item.fileType || "").toLowerCase();
  const iconToneClass = fileType.includes("pdf") ? "delegation-minutes-card__icon-box--danger" : "delegation-minutes-card__icon-box--blue";

  return (
    <article className="delegation-minutes-card delegation-minutes-card--interactive" onClick={() => onOpenDetail(item)}>
      <div className={`delegation-minutes-card__icon-box ${iconToneClass}`}>
        <Icon name="note" className="delegation-minutes-card__icon" />
      </div>

      <div className="delegation-minutes-card__content">
        <div className="delegation-minutes-card__main">
          <div className="delegation-minutes-card__header">
            <div className="delegation-minutes-card__title-block">
              <h3>{item.title}</h3>
              <div className="delegation-minutes-card__tags">
                <span className="delegation-minutes-card__tag delegation-minutes-card__tag--version">{item.version}</span>
                <span className="delegation-minutes-card__tag delegation-minutes-card__tag--type">{item.fileType}</span>
                <span className="delegation-minutes-card__session">
                  <Icon name="calendar" className="delegation-minutes-card__session-icon" />
                  {item.sessionTitle}
                </span>
              </div>
            </div>
          </div>

          <div className="delegation-minutes-card__meta">
            <span>
              <Icon name="user-round" className="delegation-minutes-card__meta-icon" />
              {`Tải lên bởi: ${item.uploadedBy}`}
            </span>
            <span>
              <Icon name="clock" className="delegation-minutes-card__meta-icon" />
              {item.uploadedAt}
            </span>
          </div>
        </div>

        <div className="delegation-minutes-card__actions" aria-label={`Thao tác với ${item.title}`}>
          <button className="delegation-minutes-card__action" type="button" aria-label={`Chỉnh sửa ${item.title}`} onClick={(event) => { event.stopPropagation(); onEdit(item); }}>
            <Icon name="edit-2" className="delegation-minutes-card__action-icon" />
          </button>
          <button className="delegation-minutes-card__action delegation-minutes-card__action--danger" type="button" aria-label={`Xóa ${item.title}`} onClick={(event) => { event.stopPropagation(); onDelete(item); }}>
            <Icon name="trash-2" className="delegation-minutes-card__action-icon" />
          </button>
          <button className="delegation-minutes-card__action" type="button" aria-label={`Tải lên phiên bản mới cho ${item.title}`} onClick={(event) => { event.stopPropagation(); onUploadVersion(item); }}>
            <Icon name="upload" className="delegation-minutes-card__action-icon" />
          </button>
        </div>
      </div>
    </article>
  );
}

function MinutesDocumentPreview({ detail }) {
  return (
    <div className="delegation-minutes-viewer__canvas">
      <article className="delegation-minutes-document">
        <header className="delegation-minutes-document__hero">
          <h2>{detail.preview.heading}</h2>
          <p>{detail.preview.subtitle}</p>
          <span>{detail.preview.sessionTitle}</span>
        </header>

        <section className="delegation-minutes-document__section">
          <h3>I. THÔNG TIN CHUNG</h3>
          <p>{detail.preview.intro}</p>
        </section>

        <section className="delegation-minutes-document__section">
          <h3>II. THÀNH PHẦN THAM DỰ</h3>
          <h4>A. Phía đơn vị chủ trì:</h4>
          <ul>
            {detail.preview.attendeesGovernment.map((member) => <li key={member}>{member}</li>)}
          </ul>
          <h4>B. Phía đối tác:</h4>
          <ul>
            {detail.preview.attendeesPartner.map((member) => <li key={member}>{member}</li>)}
          </ul>
        </section>

        <section className="delegation-minutes-document__section">
          <h3>III. NỘI DUNG CUỘC HỌP</h3>
          {detail.preview.discussionItems.map((section) => (
            <div key={section.title} className="delegation-minutes-document__topic">
              <h4>{section.title}</h4>
              <p>{section.body}</p>
            </div>
          ))}
        </section>

        <section className="delegation-minutes-document__summary">
          <strong>KẾT LUẬN</strong>
          <p>{detail.preview.conclusion}</p>
        </section>

        <footer className="delegation-minutes-document__signatures">
          <div>
            <strong>ĐẠI DIỆN UBND TỈNH</strong>
            <span>(Ký tên, đóng dấu)</span>
            <strong>{detail.preview.signatures[0]}</strong>
          </div>
          <div>
            <strong>ĐẠI DIỆN ĐỐI TÁC</strong>
            <span>(Ký tên, đóng dấu)</span>
            <strong>{detail.preview.signatures[1]}</strong>
          </div>
        </footer>
      </article>
    </div>
  );
}

function MinutesVersionCard({ version, isActive, onOpen }) {
  return (
    <article className={`delegation-minutes-side-card${isActive ? " delegation-minutes-side-card--active" : ""}`}>
      <div className="delegation-minutes-side-card__top">
        <span className={`delegation-minutes-side-card__badge${isActive ? " delegation-minutes-side-card__badge--active" : ""}`}>{version.version}</span>
      </div>

      <div className="delegation-minutes-side-card__meta">
        <span>
          <Icon name="user-round" className="delegation-minutes-side-card__meta-icon" />
          {version.uploadedBy}
        </span>
        <span>
          <Icon name="clock" className="delegation-minutes-side-card__meta-icon" />
          {version.uploadedAt}
        </span>
      </div>

      <div className="delegation-minutes-side-card__summary">{version.summary}</div>

      <div className="delegation-minutes-side-card__actions">
        {!isActive ? (
          <button className="delegation-minutes-side-card__button" type="button" onClick={() => onOpen(version.id)}>
            <Icon name="eye" className="delegation-minutes-side-card__button-icon" />
            <span>Xem</span>
          </button>
        ) : null}
        <button className="delegation-minutes-side-card__button" type="button">
          <Icon name="download" className="delegation-minutes-side-card__button-icon" />
          <span>Tải</span>
        </button>
      </div>
    </article>
  );
}

function MinutesInfoRow({ icon, label, value, secondary }) {
  return (
    <div className="delegation-minutes-info-row">
      <Icon name={icon} className="delegation-minutes-info-row__icon" />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        {secondary ? <small>{secondary}</small> : null}
      </div>
    </div>
  );
}

function MinutesDetailView({ detail, activeVersionId, panel, onChangePanel, onChangeVersion, onBack }) {
  const activeVersion = detail.versions.find((item) => item.id === activeVersionId) || detail.versions[0];

  return (
    <section className="delegation-minutes-viewer">
      <header className="delegation-minutes-viewer__header">
        <div className="delegation-minutes-viewer__title-group">
          <button className="delegation-minutes-viewer__back" type="button" onClick={onBack}>
            <Icon name="arrow-left" className="delegation-minutes-viewer__back-icon" />
            <span>Quay lại danh sách</span>
          </button>
          <h2>{detail.title}</h2>
        </div>

        <div className="delegation-minutes-viewer__toolbar">
          <button className="delegation-minutes-viewer__danger" type="button">Xóa</button>
          <div className="delegation-minutes-viewer__zoom">
            <button type="button" aria-label="Thu nhỏ">
              <span>-</span>
            </button>
            <span>100%</span>
            <button type="button" aria-label="Phóng to">
              <span>+</span>
            </button>
          </div>
          <button className="delegation-minutes-viewer__tool" type="button" aria-label="Tải xuống">
            <Icon name="download" className="delegation-minutes-viewer__tool-icon" />
            <span>Tải xuống</span>
          </button>
          <button className="delegation-minutes-viewer__icon-button" type="button" aria-label="Đóng" onClick={onBack}>
            <Icon name="x" className="delegation-minutes-viewer__tool-icon" />
          </button>
        </div>
      </header>

      <div className="delegation-minutes-viewer__body">
        <MinutesDocumentPreview detail={detail} />

        <aside className="delegation-minutes-sidebar">
          <div className="delegation-minutes-sidebar__tabs">
            <button className={`delegation-minutes-sidebar__tab${panel === "versions" ? " delegation-minutes-sidebar__tab--active" : ""}`} type="button" onClick={() => onChangePanel("versions")}>Phiên bản</button>
            <button className={`delegation-minutes-sidebar__tab${panel === "general" ? " delegation-minutes-sidebar__tab--active" : ""}`} type="button" onClick={() => onChangePanel("general")}>Thông tin chung</button>
          </div>

          <div className="delegation-minutes-sidebar__content">
            {panel === "versions" ? (
              <div className="delegation-minutes-sidebar__versions">
                {detail.versions.map((version) => <MinutesVersionCard key={version.id} version={version} isActive={version.id === activeVersion.id} onOpen={onChangeVersion} />)}
              </div>
            ) : (
              <div className="delegation-minutes-sidebar__sections">
                <section className="delegation-minutes-sidebar__section">
                  <div className="delegation-minutes-sidebar__section-title">
                    <Icon name="note" className="delegation-minutes-sidebar__section-icon" />
                    <h3>Thông tin tệp</h3>
                  </div>
                  <MinutesInfoRow icon="user-round" label="Người tải lên" value={activeVersion.uploadedBy} />
                  <MinutesInfoRow icon="clock" label="Thời gian tải lên" value={activeVersion.uploadedAt} />
                  <MinutesInfoRow icon="note" label="Mô tả" value={activeVersion.summary} />
                </section>

                <section className="delegation-minutes-sidebar__section delegation-minutes-sidebar__section--separated">
                  <div className="delegation-minutes-sidebar__section-title">
                    <Icon name="note" className="delegation-minutes-sidebar__section-icon" />
                    <h3>Thông tin biên bản</h3>
                  </div>
                  <MinutesInfoRow icon="calendar" label="Buổi làm việc" value={detail.noteInfo.sessionTitle} secondary={detail.noteInfo.sessionDate} />
                  <MinutesInfoRow icon="note" label="Phiên bản" value={`Tổng cộng ${detail.noteInfo.totalVersions} phiên bản`} />
                </section>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

function MinutesTabContent({ delegation }) {
  const [pageSize, setPageSize] = useState(3);
  const [page, setPage] = useState(1);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState(createMinutesUploadForm());
  const [uploadTargetItem, setUploadTargetItem] = useState(null);
  const [minutesItemsState, setMinutesItemsState] = useState(() => buildMinutesItems(delegation));
  const [searchQuery, setSearchQuery] = useState("");
  const [uploaderFilter, setUploaderFilter] = useState("Tất cả người tải lên");
  const [selectedMinutesItem, setSelectedMinutesItem] = useState(null);
  const [selectedVersionId, setSelectedVersionId] = useState(null);
  const [detailPanel, setDetailPanel] = useState("versions");
  const minutesItems = minutesItemsState;
  const scheduleItems = delegation.scheduleItems || [];
  const uploaderOptions = useMemo(
    () => ["Tất cả người tải lên", ...new Set(minutesItems.map((item) => item.uploadedBy).filter(Boolean))],
    [minutesItems]
  );
  const filteredMinutesItems = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    return minutesItems.filter((item) => {
      const matchesSearch = !keyword || [item.title, item.version, item.fileType, item.sessionTitle, item.uploadedBy]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword));
      const matchesUploader = uploaderFilter === "Tất cả người tải lên" || item.uploadedBy === uploaderFilter;
      return matchesSearch && matchesUploader;
    });
  }, [minutesItems, searchQuery, uploaderFilter]);
  const totalPages = Math.max(1, Math.ceil(filteredMinutesItems.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredMinutesItems.slice(startIndex, startIndex + pageSize);
  }, [currentPage, filteredMinutesItems, pageSize]);
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);
  const detailData = selectedMinutesItem ? buildMinutesDetail(selectedMinutesItem, delegation, minutesItems) : null;

  useEffect(() => {
    setPage(1);
    setIsUploadModalOpen(false);
    setUploadForm(createMinutesUploadForm());
    setUploadTargetItem(null);
    setMinutesItemsState(buildMinutesItems(delegation));
    setSearchQuery("");
    setUploaderFilter("Tất cả người tải lên");
    setSelectedMinutesItem(null);
    setSelectedVersionId(null);
    setDetailPanel("versions");
  }, [delegation]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, uploaderFilter]);

  const handleUploadFormChange = (field, value) => setUploadForm((current) => ({ ...current, [field]: value }));
  const handleOpenUploadModal = () => {
    setUploadTargetItem(null);
    setUploadForm(createMinutesUploadForm());
    setIsUploadModalOpen(true);
  };
  const handleOpenVersionUploadModal = (item) => {
    const linkedSession = findScheduleForMinutesItem(item, scheduleItems);
    setUploadTargetItem(item);
    setUploadForm(createMinutesUploadForm({
      title: item.title,
      sessionId: linkedSession?.id || "",
    }));
    setIsUploadModalOpen(true);
  };
  const handleFileChange = (file) => {
    if (!file) return;
    setUploadForm((current) => ({
      ...current,
      fileName: file.name,
      title: current.title || file.name.replace(/\.[^.]+$/, ""),
    }));
  };
  const handleCloseUploadModal = () => {
    setIsUploadModalOpen(false);
    setUploadTargetItem(null);
    setUploadForm(createMinutesUploadForm());
  };
  const handleSubmitUpload = () => {
    const nextItem = buildUploadedMinutesItem(uploadForm, delegation, scheduleItems, minutesItems.length, uploadTargetItem, minutesItems);
    setMinutesItemsState((current) => [nextItem, ...current].map((item, index) => ({ ...item, order: index + 1 })));
    setPage(1);
    handleCloseUploadModal();
  };
  const handleOpenDetail = (item) => {
    setSelectedMinutesItem(item);
    setSelectedVersionId(item.id);
    setDetailPanel("versions");
  };
  const handleCloseDetail = () => {
    setSelectedMinutesItem(null);
    setSelectedVersionId(null);
    setDetailPanel("versions");
  };
  const handleEditMinutes = (item) => {
    setSelectedMinutesItem(item);
    setSelectedVersionId(item.id);
    setDetailPanel("general");
  };
  const handleDeleteMinutes = (item) => {
    setMinutesItemsState((current) => current.filter((candidate) => candidate.id !== item.id).map((candidate, index) => ({ ...candidate, order: index + 1 })));
  };
  const handleChangeVersion = (versionId) => setSelectedVersionId(versionId);

  if (isOverviewOnlyDelegation(delegation)) {
    return (
      <>
        <DelegationTabEmptyState
          {...TAB_EMPTY_STATE.minutes}
          onPrimary={handleOpenUploadModal}
        />
        {isUploadModalOpen ? <UploadMinutesModal form={uploadForm} scheduleItems={scheduleItems} onChange={handleUploadFormChange} onFileChange={handleFileChange} onClose={handleCloseUploadModal} onSubmit={handleSubmitUpload} /> : null}
      </>
    );
  }

  return (
    <>
      {detailData ? (
        <MinutesDetailView detail={detailData} activeVersionId={selectedVersionId} panel={detailPanel} onChangePanel={setDetailPanel} onChangeVersion={handleChangeVersion} onBack={handleCloseDetail} />
      ) : (
        <section className="delegation-minutes-panel">
          <div className="delegation-minutes-panel__header">
            <div>
              <h2>Danh sách biên bản</h2>
              <p>{`${minutesItems.length} biên bản`}</p>
            </div>

            <button className="delegation-minutes-panel__upload" type="button" onClick={handleOpenUploadModal}>
              <Icon name="upload" className="delegation-minutes-panel__upload-icon" />
              <span>Tải lên biên bản mới</span>
            </button>
          </div>

          <div className="delegation-minutes-panel__toolbar">
            <label className="delegation-minutes-panel__search">
              <Icon name="search" className="delegation-minutes-panel__search-icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Nhập từ khóa tìm kiếm..."
                aria-label="Tìm kiếm biên bản"
              />
            </label>

            <label className="delegation-minutes-panel__filter">
              <select value={uploaderFilter} onChange={(event) => setUploaderFilter(event.target.value)} aria-label="Lọc người tải lên">
                {uploaderOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" className="delegation-minutes-panel__filter-icon" />
            </label>
          </div>

          <div className="delegation-minutes-list">
            {visibleItems.length ? (
              visibleItems.map((item) => (
                <MinutesCard
                  key={item.id}
                  item={item}
                  onOpenDetail={handleOpenDetail}
                  onUploadVersion={handleOpenVersionUploadModal}
                  onEdit={handleEditMinutes}
                  onDelete={handleDeleteMinutes}
                />
              ))
            ) : (
              <div className="delegation-minutes-empty">
                <Icon name="note" className="delegation-minutes-empty__icon" />
                <span>Không tìm thấy biên bản phù hợp.</span>
              </div>
            )}
          </div>

          <div className="delegation-schedule-pagination delegation-minutes-pagination">
            <div className="delegation-schedule-pagination__page-size">
              <span>Hiển thị</span>
              <label className="delegation-schedule-pagination__select">
                <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1); }}>
                  {[3, 6, 9].map((size) => <option key={size} value={size}>{size}</option>)}
                </select>
                <Icon name="chevron-down" className="delegation-schedule-pagination__select-icon" />
              </label>
              <span>mục</span>
            </div>

            <div className="delegation-schedule-pagination__controls">
              <button className="delegation-schedule-pagination__nav" type="button" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
                <Icon name="arrow-left" className="delegation-schedule-pagination__nav-icon" />
                <span>Trước</span>
              </button>
              <div className="delegation-schedule-pagination__pages">
                {pageNumbers.map((pageNumber) => <button key={pageNumber} className={`delegation-schedule-pagination__page${pageNumber === currentPage ? " delegation-schedule-pagination__page--active" : ""}`} type="button" onClick={() => setPage(pageNumber)}>{pageNumber}</button>)}
              </div>
              <button className="delegation-schedule-pagination__nav" type="button" disabled={currentPage === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>
                <span>Sau</span>
                <Icon name="chevron-right" className="delegation-schedule-pagination__nav-icon" />
              </button>
            </div>

            <div className="delegation-schedule-pagination__total">{`Tổng: ${filteredMinutesItems.length} mục`}</div>
          </div>
        </section>
      )}

      {isUploadModalOpen ? <UploadMinutesModal form={uploadForm} scheduleItems={scheduleItems} title={uploadTargetItem ? "Tải lên phiên bản mới" : "Tải lên biên bản"} onChange={handleUploadFormChange} onFileChange={handleFileChange} onClose={handleCloseUploadModal} onSubmit={handleSubmitUpload} /> : null}
    </>
  );
}

function DelegationActionItemRow({ item, onOpen }) {
  const statusLabel = item.status === "Đã hủy" ? "Bị từ chối" : item.status;

  return (
    <tr>
      <td className="action-item-table__index">{item.order}</td>
      <td>
        <div className="action-item-table__title-block">
          <div className="action-item-table__title">{item.title}</div>
          <div className="action-item-table__subtitle">{item.sessionTitle}</div>
        </div>
      </td>
      <td className="action-item-table__delegation">{item.delegationName}</td>
      <td>
        <span className={`action-item-badge ${ACTION_ITEM_PRIORITY_META[item.priority] || ""}`}>{item.priority}</span>
      </td>
      <td>
        <span className={`action-item-badge ${ACTION_ITEM_STATUS_META[statusLabel] || ""}`}>{statusLabel}</span>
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
        <button className="action-item-table__action-button" type="button" aria-label={`Xem đầu việc ${item.title}`} onClick={() => onOpen(item)}>
          <Icon name="chevron-right" className="action-item-table__action-icon" />
        </button>
      </td>
    </tr>
  );
}

function ActionItemComment({ item }) {
  const parts = item.message.split(/(@[^\s]+)/g).filter(Boolean);

  return (
    <article className={`delegation-action-item-comment${item.author === "Trần Thị B" ? " delegation-action-item-comment--nested" : ""}`}>
      <span className="delegation-action-item-comment__avatar">{item.initials}</span>
      <div className="delegation-action-item-comment__body">
        <div className="delegation-action-item-comment__meta">
          <strong>{item.author}</strong>
          <span>{item.time}</span>
        </div>
        <p>
          {parts.map((part, index) =>
            part.startsWith("@") ? <mark key={`${item.id}-${index}`}>{part}</mark> : <React.Fragment key={`${item.id}-${index}`}>{part}</React.Fragment>
          )}
        </p>
        {item.canReply ? <button type="button">Trả lời</button> : null}
      </div>
    </article>
  );
}

function ActionItemHistoryEntry({ item, isLast }) {
  return (
    <article className="delegation-action-item-history-entry">
      <div className="delegation-action-item-history-entry__rail">
        <span className="delegation-action-item-history-entry__dot">
          <Icon name="clock" className="delegation-action-item-history-entry__icon" />
        </span>
        {!isLast ? <span className="delegation-action-item-history-entry__line" /> : null}
      </div>
      <div className="delegation-action-item-history-entry__body">
        <div className="delegation-action-item-history-entry__meta">
          <strong>{item.actor}</strong>
          {item.time ? <span>{item.time}</span> : null}
        </div>
        {item.label ? <p>{`${item.label} ${item.from} → ${item.to}`}</p> : null}
      </div>
    </article>
  );
}

function ActionItemDetailView({ item, onBack }) {
  const [activePanel, setActivePanel] = useState("discussion");
  const statusLabel = item.status === "Đã hủy" ? "Bị từ chối" : item.status;

  useEffect(() => {
    setActivePanel("discussion");
  }, [item.id]);

  return (
    <section className="delegation-action-item-detail">
      <header className="delegation-action-item-detail__header">
        <div className="delegation-action-item-detail__title-block">
          <button className="delegation-action-item-detail__back" type="button" onClick={onBack}>
            <Icon name="arrow-left" className="delegation-action-item-detail__back-icon" />
            <span>Quay lại danh sách</span>
          </button>
          <h2>{`${item.code} - ${item.title}`}</h2>
          <div className="delegation-action-item-detail__badges">
            <span className={`action-item-badge ${ACTION_ITEM_STATUS_META[statusLabel] || ""}`}>{statusLabel}</span>
            <span className={`action-item-badge ${ACTION_ITEM_PRIORITY_META[item.priority] || ""}`}>{item.priority}</span>
          </div>
        </div>

        <div className="delegation-action-item-detail__actions">
          <button type="button">
            <Icon name="edit-2" className="delegation-action-item-detail__action-icon" />
            <span>Chỉnh sửa</span>
          </button>
          <button type="button" className="delegation-action-item-detail__danger">
            <Icon name="trash-2" className="delegation-action-item-detail__action-icon" />
            <span>Hủy đầu việc</span>
          </button>
        </div>
      </header>

      <section className="delegation-action-item-detail__overview">
        <div className="delegation-action-item-detail__grid">
          <div>
            <span>Thuộc đoàn</span>
            <strong>{item.delegationName}</strong>
          </div>
          <div>
            <span>Thuộc buổi</span>
            <strong>{item.sessionTitle}</strong>
          </div>
          <div>
            <span>Người thực hiện</span>
            <strong>{item.owner}</strong>
          </div>
          <div>
            <span>Đơn vị phụ trách</span>
            <strong>{item.unit}</strong>
          </div>
          <div>
            <span>Hạn xử lý</span>
            <strong>{item.dueDate}</strong>
          </div>
          <div>
            <span>Ngày tạo</span>
            <strong>{item.createdAt}</strong>
          </div>
          <div>
            <span>Cập nhật gần nhất</span>
            <strong>{item.updatedAt}</strong>
          </div>
        </div>

        <div className="delegation-action-item-detail__grid delegation-action-item-detail__grid--secondary">
          <div>
            <span>NGƯỜI GIAO NHIỆM VỤ</span>
            <strong>{item.assignedBy}</strong>
          </div>
          <div>
            <span>THỜI GIAN GIAO NHIỆM VỤ</span>
            <strong>{item.assignedAt}</strong>
          </div>
          <div>
            <span>THỜI GIAN HOÀN THÀNH</span>
            <strong>{item.completedAt}</strong>
          </div>
          <div>
            <span>LÍ DO HỦY</span>
            <strong>{item.cancelReason}</strong>
          </div>
        </div>

        <div className="delegation-action-item-detail__description">
          <span>Mô tả chi tiết</span>
          <p>{item.description}</p>
        </div>
      </section>

      <section className="delegation-action-item-detail__activity">
        <div className="delegation-action-item-detail__activity-tabs">
          <button className={`delegation-action-item-detail__activity-tab${activePanel === "discussion" ? " delegation-action-item-detail__activity-tab--active" : ""}`} type="button" onClick={() => setActivePanel("discussion")}>
            {`Trao đổi (${item.comments.length})`}
          </button>
          <button className={`delegation-action-item-detail__activity-tab${activePanel === "history" ? " delegation-action-item-detail__activity-tab--active" : ""}`} type="button" onClick={() => setActivePanel("history")}>
            Lịch sử
          </button>
        </div>

        {activePanel === "discussion" ? (
          <>
            <div className="delegation-action-item-detail__composer">
              <textarea rows="3" placeholder="Viết bình luận... gõ @ để nhắc tên" />
              <button type="button">
                <Icon name="send" className="delegation-action-item-detail__send-icon" />
                <span>Gửi</span>
              </button>
            </div>

            <div className="delegation-action-item-detail__comments">
              {item.comments.map((comment) => (
                <ActionItemComment key={comment.id} item={comment} />
              ))}
            </div>
          </>
        ) : (
          <div className="delegation-action-item-detail__history">
            {item.history.map((historyItem, index) => (
              <ActionItemHistoryEntry key={historyItem.id} item={historyItem} isLast={index === item.history.length - 1} />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

function normalizeFilterText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function ActionItemFilterCombobox({ value, options, allValue, onChange, ariaLabel, className = "" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const hasSelection = value !== allValue;

  const filteredOptions = useMemo(() => {
    const normalizedQuery = normalizeFilterText(query);
    const specificOptions = options.filter((option) => option !== allValue);
    if (!normalizedQuery) return options;
    return [
      allValue,
      ...specificOptions.filter((option) => normalizeFilterText(option).includes(normalizedQuery)),
    ];
  }, [allValue, options, query]);

  useEffect(() => {
    if (!open) return undefined;

    function handleClickOutside(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
        setQuery("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleSelect = (option) => {
    onChange(option);
    setOpen(false);
    setQuery("");
  };

  const handleClear = () => {
    onChange(allValue);
    setOpen(false);
    setQuery("");
  };

  return (
    <div className={`action-item-filter-combobox ${className}`.trim()} ref={rootRef}>
      <div className={`action-item-filter-combobox__control${open ? " action-item-filter-combobox__control--open" : ""}`}>
        <input
          type="text"
          value={open ? query : value}
          placeholder={value}
          aria-label={ariaLabel}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
        />

        {hasSelection ? (
          <button className="action-item-filter-combobox__clear" type="button" aria-label={`Bỏ chọn ${ariaLabel}`} onClick={handleClear}>
            <Icon name="x" className="action-item-filter-combobox__icon" />
          </button>
        ) : null}

        <button
          className="action-item-filter-combobox__toggle"
          type="button"
          aria-label={`Mở ${ariaLabel}`}
          onClick={() => {
            setOpen((current) => !current);
            setQuery("");
          }}
        >
          <Icon name="chevron-down" className="action-item-filter-combobox__icon" />
        </button>
      </div>

      {open ? (
        <div className="action-item-filter-combobox__menu">
          {filteredOptions.length ? filteredOptions.map((option) => (
            <button
              key={option}
              className={`action-item-filter-combobox__option${option === value ? " action-item-filter-combobox__option--active" : ""}`}
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          )) : <div className="action-item-filter-combobox__empty">Không có kết quả phù hợp</div>}
        </div>
      ) : null}
    </div>
  );
}

function formatActionItemDateInput(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return value;
  return `${day}/${month}/${year}`;
}

function CreateActionItemDrawer({ delegation, sessionOptions, ownerOptions, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    sessionTitle: "",
    owner: "",
    priority: "Bình thường",
    dueDate: "",
  });

  const canSubmit = Boolean(form.title.trim() && form.owner && form.dueDate);

  const handleChange = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    onSubmit(form);
  };

  return (
    <div className="delegation-action-create-drawer__backdrop" role="presentation" onClick={onClose}>
      <aside className="delegation-action-create-drawer" role="dialog" aria-modal="true" aria-label="Tạo đầu việc" onClick={(event) => event.stopPropagation()}>
        <header className="delegation-action-create-drawer__header">
          <div>
            <h2>Tạo đầu việc</h2>
            <p>Đầu việc được tạo trong phạm vi đoàn đang xem</p>
          </div>
          <button type="button" aria-label="Đóng popup tạo đầu việc" onClick={onClose}>
            <Icon name="x" className="delegation-action-create-drawer__close-icon" />
          </button>
        </header>

        <div className="delegation-action-create-drawer__body">
          <label className="delegation-action-create-field">
            <span>Tiêu đề đầu việc <strong>*</strong></span>
            <div className="delegation-action-create-input">
              <input
                value={form.title}
                onChange={(event) => handleChange("title", event.target.value)}
                placeholder="Ví dụ: Chuẩn bị báo cáo đánh giá năng lực công nghệ"
              />
            </div>
          </label>

          <label className="delegation-action-create-field">
            <span>Mô tả</span>
            <div className="delegation-action-create-textarea">
              <textarea
                value={form.description}
                onChange={(event) => handleChange("description", event.target.value)}
                placeholder="Nhập nội dung chi tiết cần thực hiện, yêu cầu hoặc kết quả mong muốn..."
              />
            </div>
          </label>

          <label className="delegation-action-create-field">
            <span>Buổi làm việc</span>
            <div className="delegation-action-create-select">
              <select className={!form.sessionTitle ? "delegation-action-create-select__placeholder" : ""} value={form.sessionTitle} onChange={(event) => handleChange("sessionTitle", event.target.value)}>
                <option value="">Chọn buổi làm việc</option>
                {sessionOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <Icon name="chevron-down" className="delegation-action-create-select__icon" />
            </div>
          </label>

          <label className="delegation-action-create-field">
            <span>Người thực hiện chính <strong>*</strong></span>
            <div className="delegation-action-create-select">
              <select className={!form.owner ? "delegation-action-create-select__placeholder" : ""} value={form.owner} onChange={(event) => handleChange("owner", event.target.value)}>
                <option value="">Chọn người thực hiện</option>
                {ownerOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <Icon name="chevron-down" className="delegation-action-create-select__icon" />
            </div>
          </label>

          <label className="delegation-action-create-field">
            <span>Độ ưu tiên</span>
            <div className="delegation-action-create-select">
              <select value={form.priority} onChange={(event) => handleChange("priority", event.target.value)}>
                {ACTION_ITEM_PRIORITY_OPTIONS.filter((option) => option !== "Tất cả độ ưu tiên").map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <Icon name="chevron-down" className="delegation-action-create-select__icon" />
            </div>
          </label>

          <label className="delegation-action-create-field">
            <span>Hạn xử lý <strong>*</strong></span>
            <div className="delegation-action-create-input delegation-action-create-input--date">
              <input
                type="date"
                value={form.dueDate}
                onChange={(event) => handleChange("dueDate", event.target.value)}
                aria-label="Hạn xử lý"
              />
              <Icon name="calendar" className="delegation-action-create-input__icon" />
            </div>
          </label>
        </div>

        <footer className="delegation-action-create-drawer__footer">
          <button className="delegation-action-create-drawer__button" type="button" onClick={onClose}>Hủy</button>
          <button
            className={`delegation-action-create-drawer__button delegation-action-create-drawer__button--primary${canSubmit ? "" : " delegation-action-create-drawer__button--disabled"}`}
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            <Icon name="save" className="delegation-action-create-drawer__button-icon" />
            <span>Tạo đầu việc</span>
          </button>
        </footer>
      </aside>
    </div>
  );
}

function ActionItemsTabContent({ delegation }) {
  const baseActionItems = useMemo(() => buildDelegationActionItems(delegation), [delegation]);
  const [createdActionItems, setCreatedActionItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [ownerFilter, setOwnerFilter] = useState("Tất cả người phụ trách");
  const [statusFilter, setStatusFilter] = useState("Tất cả trạng thái");
  const [priorityFilter, setPriorityFilter] = useState("Tất cả độ ưu tiên");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isCreateDrawerOpen, setCreateDrawerOpen] = useState(false);

  const actionItems = useMemo(
    () => [...createdActionItems, ...baseActionItems].map((item, index) => ({ ...item, order: index + 1 })),
    [baseActionItems, createdActionItems]
  );

  useEffect(() => {
    setCreatedActionItems([]);
    setSearchQuery("");
    setOwnerFilter("Tất cả người phụ trách");
    setStatusFilter("Tất cả trạng thái");
    setPriorityFilter("Tất cả độ ưu tiên");
    setPageSize(5);
    setCurrentPage(1);
    setSelectedItem(null);
    setCreateDrawerOpen(false);
  }, [delegation.id]);

  const ownerOptions = useMemo(
    () => ["Tất cả người phụ trách", ...new Set(actionItems.map((item) => item.owner))],
    [actionItems]
  );
  const statusOptions = ACTION_ITEM_STATUS_OPTIONS;
  const priorityOptions = ACTION_ITEM_PRIORITY_OPTIONS;
  const createOwnerOptions = useMemo(
    () => [...new Set([
      ...(delegation.participantMembers?.map((member) => member.name) || []),
      ...actionItems.map((item) => item.owner),
    ].filter(Boolean))],
    [actionItems, delegation.participantMembers]
  );
  const createSessionOptions = useMemo(
    () => [...new Set((delegation.scheduleItems?.map((item) => item.title) || []).filter(Boolean))],
    [delegation.scheduleItems]
  );

  const filteredItems = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return actionItems
      .filter((item) => {
        const matchesKeyword = !keyword || [item.title, item.sessionTitle, item.delegationName, item.owner]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(keyword));
        const matchesOwner = ownerFilter === "Tất cả người phụ trách" || item.owner === ownerFilter;
        const itemStatus = item.status === "Đã hủy" ? "Bị từ chối" : item.status;
        const matchesStatus = statusFilter === "Tất cả trạng thái" || itemStatus === statusFilter;
        const matchesPriority = priorityFilter === "Tất cả độ ưu tiên" || item.priority === priorityFilter;

        return matchesKeyword && matchesOwner && matchesStatus && matchesPriority;
      })
  }, [actionItems, ownerFilter, priorityFilter, searchQuery, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const visibleItems = filteredItems.slice((safePage - 1) * pageSize, safePage * pageSize);
  const firstPageNumber = Math.min(Math.max(1, safePage - 1), Math.max(1, totalPages - 2));
  const pageNumbers = Array.from({ length: Math.min(3, totalPages) }, (_, index) => firstPageNumber + index);

  const resetPage = () => setCurrentPage(1);

  const handleCreateActionItem = (form) => {
    const createdAt = "Vừa xong";
    const owner = form.owner;
    const newItem = {
      id: `${delegation.id}-action-created-${Date.now()}`,
      code: `AI-${String(actionItems.length + 21).padStart(5, "0")}`,
      title: form.title.trim(),
      sessionTitle: form.sessionTitle || "Chưa gắn buổi làm việc",
      delegationName: delegation.primaryPartner || delegation.title,
      unit: delegation.organization || delegation.department || "IPA Đà Nẵng",
      priority: form.priority,
      status: "Chưa thực hiện",
      owner,
      dueDate: formatActionItemDateInput(form.dueDate),
      assignedBy: delegation.ownerName || "Nguyễn Văn A",
      assignedAt: createdAt,
      createdAt,
      updatedAt: createdAt,
      completedAt: "--",
      cancelReason: "--",
      description: form.description.trim() || `Theo dõi và hoàn thành đầu việc "${form.title.trim()}" trong phạm vi đoàn ${delegation.primaryPartner || delegation.title}.`,
      comments: [],
      history: [
        {
          id: `${delegation.id}-history-created-${Date.now()}`,
          actor: `${delegation.ownerName || "Nguyễn Văn A"} đã tạo đầu việc`,
          time: createdAt,
        },
      ],
      overdue: false,
    };

    setCreatedActionItems((current) => [newItem, ...current]);
    setSearchQuery("");
    setOwnerFilter("Tất cả người phụ trách");
    setStatusFilter("Tất cả trạng thái");
    setPriorityFilter("Tất cả độ ưu tiên");
    setCurrentPage(1);
    setCreateDrawerOpen(false);
  };

  if (isOverviewOnlyDelegation(delegation)) {
    return (
      <>
        <DelegationTabEmptyState
          {...TAB_EMPTY_STATE.actionItems}
          onPrimary={() => setCreateDrawerOpen(true)}
        />
        {isCreateDrawerOpen ? (
          <CreateActionItemDrawer
            delegation={delegation}
            sessionOptions={createSessionOptions}
            ownerOptions={createOwnerOptions}
            onClose={() => setCreateDrawerOpen(false)}
            onSubmit={handleCreateActionItem}
          />
        ) : null}
      </>
    );
  }

  if (selectedItem) {
    return <ActionItemDetailView item={selectedItem} onBack={() => setSelectedItem(null)} />;
  }

  return (
    <section className="delegation-action-items-panel">
      <div className="delegation-action-items-panel__filters">
        <label className="delegation-action-items-search">
          <Icon name="search" className="delegation-action-items-search__icon" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              resetPage();
            }}
            placeholder="Nhập từ khóa tìm kiếm..."
            aria-label="Tìm kiếm đầu việc"
          />
        </label>

        <ActionItemFilterCombobox
          value={priorityFilter}
          options={priorityOptions}
          allValue="Tất cả độ ưu tiên"
          ariaLabel="lọc độ ưu tiên"
          className="action-item-filter-combobox--priority"
          onChange={(nextValue) => {
            setPriorityFilter(nextValue);
            resetPage();
          }}
        />

        <ActionItemFilterCombobox
          value={statusFilter}
          options={statusOptions}
          allValue="Tất cả trạng thái"
          ariaLabel="lọc trạng thái"
          className="action-item-filter-combobox--status"
          onChange={(nextValue) => {
            setStatusFilter(nextValue);
            resetPage();
          }}
        />

        <ActionItemFilterCombobox
          value={ownerFilter}
          options={ownerOptions}
          allValue="Tất cả người phụ trách"
          ariaLabel="lọc người phụ trách"
          className="action-item-filter-combobox--owner"
          onChange={(nextValue) => {
            setOwnerFilter(nextValue);
            resetPage();
          }}
        />

        <button className="delegation-action-items-create-button" type="button" onClick={() => setCreateDrawerOpen(true)}>
          <Icon name="plus" className="delegation-action-items-create-button__icon" />
          <span>Tạo đầu việc</span>
        </button>
      </div>

      <div className="action-item-table-wrap delegation-action-items-panel__table">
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
            {visibleItems.map((item) => (
              <DelegationActionItemRow key={item.id} item={item} onOpen={setSelectedItem} />
            ))}
            {!visibleItems.length ? (
              <tr>
                <td className="delegation-action-items-empty" colSpan="8">Không có đầu việc phù hợp</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="action-item-pagination-bar delegation-action-items-panel__footer">
        <div className="action-item-page-size">
          <span>Hiển thị</span>
          <label className="action-item-page-size__select">
            <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); resetPage(); }}>
              {ACTION_ITEM_PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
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

          <div className="action-item-pagination__pages">
            {pageNumbers.map((page) => (
              <button key={page} className={`action-item-pagination__page${page === safePage ? " action-item-pagination__page--active" : ""}`} type="button" onClick={() => setCurrentPage(page)}>
                {page}
              </button>
            ))}
          </div>

          <button className="action-item-pagination__nav" type="button" disabled={safePage === totalPages} onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}>
            <span>Sau</span>
            <Icon name="chevron-right" className="action-item-pagination__icon" />
          </button>
        </div>

        <div className="action-item-total">{`Tổng: ${filteredItems.length} mục`}</div>
      </div>

      {isCreateDrawerOpen ? (
        <CreateActionItemDrawer
          delegation={delegation}
          sessionOptions={createSessionOptions}
          ownerOptions={createOwnerOptions}
          onClose={() => setCreateDrawerOpen(false)}
          onSubmit={handleCreateActionItem}
        />
      ) : null}
    </section>
  );
}

function DelegationDocumentIcon({ type }) {
  const iconName = type === "ppt" ? "note" : type === "xls" ? "folder" : "note";

  return (
    <span className="delegation-document-list__file-icon-box">
      <Icon name={iconName} className="delegation-document-list__file-icon" />
    </span>
  );
}

function DelegationDocumentPreview({ detail, activeVersion }) {
  return (
    <div className="delegation-minutes-viewer__canvas">
      <article className="delegation-document-detail-sheet">
        <header className="delegation-document-detail-sheet__hero">
          <div className="delegation-document-detail-sheet__hero-top">
            <span className="delegation-document-detail-sheet__badge">{activeVersion.fileType}</span>
            <span className="delegation-document-detail-sheet__badge delegation-document-detail-sheet__badge--muted">{activeVersion.version}</span>
          </div>
          <h2>{detail.preview.heading}</h2>
          <p>{detail.preview.delegationTitle}</p>
          <span>{detail.preview.sessionTitle}</span>
          <small>{detail.preview.sessionMeta}</small>
        </header>

        <section className="delegation-document-detail-sheet__section">
          <h3>Tóm tắt tài liệu</h3>
          <p>{detail.preview.summary}</p>
        </section>

        <section className="delegation-document-detail-sheet__section">
          <h3>Nội dung chính</h3>
          <div className="delegation-document-detail-sheet__checklist">
            {detail.preview.highlights.map((highlight) => (
              <div key={highlight} className="delegation-document-detail-sheet__check-item">
                <Icon name="check" className="delegation-document-detail-sheet__check-icon" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="delegation-document-detail-sheet__section delegation-document-detail-sheet__section--accent">
          <h3>Ghi chú quản lý tài liệu</h3>
          <div className="delegation-document-detail-sheet__notes">
            {detail.preview.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}

function DocumentVersionCard({ version, isActive, onOpen }) {
  return (
    <article className={`delegation-minutes-side-card${isActive ? " delegation-minutes-side-card--active" : ""}`}>
      <div className="delegation-minutes-side-card__top">
        <span className={`delegation-minutes-side-card__badge${isActive ? " delegation-minutes-side-card__badge--active" : ""}`}>{version.version}</span>
        <strong className="delegation-document-detail-side-card__size">{version.size}</strong>
      </div>

      <div className="delegation-document-detail-side-card__name">{version.fileName}</div>

      <div className="delegation-minutes-side-card__meta">
        <span>
          <Icon name="user-round" className="delegation-minutes-side-card__meta-icon" />
          {version.uploadedBy}
        </span>
        <span>
          <Icon name="clock" className="delegation-minutes-side-card__meta-icon" />
          {version.uploadedAt}
        </span>
      </div>

      <div className="delegation-minutes-side-card__summary">{version.summary}</div>

      <div className="delegation-minutes-side-card__actions">
        {!isActive ? (
          <button className="delegation-minutes-side-card__button" type="button" onClick={() => onOpen(version.id)}>
            <Icon name="eye" className="delegation-minutes-side-card__button-icon" />
            <span>Xem</span>
          </button>
        ) : null}
        <button className="delegation-minutes-side-card__button" type="button">
          <Icon name="download" className="delegation-minutes-side-card__button-icon" />
          <span>Tải</span>
        </button>
      </div>
    </article>
  );
}

function DelegationDocumentDetailView({ detail, activeVersionId, panel, onChangePanel, onChangeVersion, onBack }) {
  const activeVersion = detail.versions.find((version) => version.id === activeVersionId) || detail.versions[0];

  return (
    <section className="delegation-minutes-viewer delegation-document-detail-viewer">
      <header className="delegation-minutes-viewer__header">
        <div className="delegation-minutes-viewer__title-group">
          <button className="delegation-minutes-viewer__back" type="button" onClick={onBack}>
            <Icon name="arrow-left" className="delegation-minutes-viewer__back-icon" />
            <span>Quay lại danh sách</span>
          </button>
          <h2>{detail.title}</h2>
          <p className="delegation-document-detail-viewer__subtitle">{detail.subtitle}</p>
        </div>

        <div className="delegation-minutes-viewer__toolbar">
          <button className="delegation-minutes-viewer__danger" type="button">Xóa</button>
          <div className="delegation-minutes-viewer__zoom">
            <button type="button" aria-label="Thu nhỏ">
              <span>-</span>
            </button>
            <span>100%</span>
            <button type="button" aria-label="Phóng to">
              <span>+</span>
            </button>
          </div>
          <button className="delegation-minutes-viewer__tool" type="button" aria-label="Tải xuống">
            <Icon name="download" className="delegation-minutes-viewer__tool-icon" />
            <span>Tải xuống</span>
          </button>
          <button className="delegation-minutes-viewer__icon-button" type="button" aria-label="Đóng" onClick={onBack}>
            <Icon name="x" className="delegation-minutes-viewer__tool-icon" />
          </button>
        </div>
      </header>

      <div className="delegation-minutes-viewer__body">
        <DelegationDocumentPreview detail={detail} activeVersion={activeVersion} />

        <aside className="delegation-minutes-sidebar">
          <div className="delegation-minutes-sidebar__tabs">
            <button className={`delegation-minutes-sidebar__tab${panel === "versions" ? " delegation-minutes-sidebar__tab--active" : ""}`} type="button" onClick={() => onChangePanel("versions")}>Phiên bản</button>
            <button className={`delegation-minutes-sidebar__tab${panel === "general" ? " delegation-minutes-sidebar__tab--active" : ""}`} type="button" onClick={() => onChangePanel("general")}>Thông tin chung</button>
          </div>

          <div className="delegation-minutes-sidebar__content">
            {panel === "versions" ? (
              <div className="delegation-minutes-sidebar__versions">
                {detail.versions.map((version) => (
                  <DocumentVersionCard key={version.id} version={version} isActive={version.id === activeVersion.id} onOpen={onChangeVersion} />
                ))}
              </div>
            ) : (
              <div className="delegation-minutes-sidebar__sections">
                <section className="delegation-minutes-sidebar__section">
                  <div className="delegation-minutes-sidebar__section-title">
                    <Icon name="note" className="delegation-minutes-sidebar__section-icon" />
                    <h3>Thông tin tệp</h3>
                  </div>
                  <MinutesInfoRow icon="note" label="Tên file" value={detail.fileInfo.fileName} />
                  <MinutesInfoRow icon="folder" label="Dung lượng" value={activeVersion.size} secondary={activeVersion.fileType} />
                  <MinutesInfoRow icon="user-round" label="Người tải lên" value={activeVersion.uploadedBy} />
                  <MinutesInfoRow icon="clock" label="Thời gian tải lên" value={activeVersion.uploadedAt} />
                  <MinutesInfoRow icon="note" label="Mô tả" value={detail.fileInfo.description} />
                </section>

                <section className="delegation-minutes-sidebar__section delegation-minutes-sidebar__section--separated">
                  <div className="delegation-minutes-sidebar__section-title delegation-document-detail-viewer__section-title">
                    <div className="delegation-document-detail-viewer__section-heading">
                      <Icon name="calendar" className="delegation-minutes-sidebar__section-icon" />
                      <h3>Thông tin tài liệu</h3>
                    </div>
                    <button className="delegation-document-detail-viewer__edit" type="button">
                      <Icon name="edit-2" className="delegation-minutes-side-card__button-icon" />
                      <span>Chỉnh sửa</span>
                    </button>
                  </div>
                  <MinutesInfoRow icon="note" label="Tiêu đề" value={detail.documentInfo.title} />
                  <MinutesInfoRow icon="calendar" label="Buổi làm việc" value={detail.documentInfo.sessionTitle} secondary={detail.documentInfo.sessionDate} />
                  <MinutesInfoRow icon="briefcase" label="Thuộc đoàn" value={detail.documentInfo.delegationTitle} />
                  <MinutesInfoRow icon="copy" label="Phiên bản" value={`Tổng cộng ${detail.documentInfo.totalVersions} phiên bản`} />
                </section>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

function DelegationDocumentRow({ item, onOpenDetail, onOpenUpload, isActiveLayout = false }) {
  const displayName = isActiveLayout ? item.title || item.shortDescription || item.fileName : item.fileName;

  return (
    <tr>
      <td>
        <div className="delegation-document-list__file-cell">
          <DelegationDocumentIcon type={item.type} />
          <div className="delegation-document-list__file-copy">
            <div className="delegation-document-list__file-name">{displayName}</div>
            {!isActiveLayout ? <div className="delegation-document-list__file-caption">{item.shortDescription}</div> : null}
          </div>
        </div>
      </td>
      <td>
        <div className="delegation-document-list__desc">{item.description}</div>
      </td>
      <td>
        <div className="delegation-document-list__meeting">{item.meeting}</div>
      </td>
      <td>
        <div className="delegation-document-list__uploader">{item.uploader}</div>
      </td>
      <td className="delegation-document-list__action-cell">
        {isActiveLayout ? (
          <div className="delegation-document-list__actions">
            <button className="delegation-document-list__action-button" type="button" aria-label={`Chỉnh sửa tài liệu ${displayName}`} onClick={() => onOpenDetail(item)}>
              <Icon name="edit-2" className="delegation-document-list__action-icon" />
            </button>
            <button className="delegation-document-list__action-button delegation-document-list__action-button--danger" type="button" aria-label={`Xóa tài liệu ${displayName}`}>
              <Icon name="trash-2" className="delegation-document-list__action-icon" />
            </button>
            <button className="delegation-document-list__action-button" type="button" aria-label={`Upload phiên bản mới cho ${displayName}`} onClick={onOpenUpload}>
              <Icon name="upload" className="delegation-document-list__action-icon" />
            </button>
          </div>
        ) : (
          <button className="delegation-document-list__action-button" type="button" aria-label={`Xem tài liệu ${displayName}`} onClick={() => onOpenDetail(item)}>
            <Icon name="eye" className="delegation-document-list__action-icon" />
          </button>
        )}
      </td>
    </tr>
  );
}

function DelegationProgressEntry({ item, isLast }) {
  return (
    <article className="delegation-progress-log__entry">
      <div className="delegation-progress-log__rail">
        <div className={`delegation-progress-log__node ${item.iconClassName}`}>
          <Icon name="clock" className="delegation-progress-log__node-icon" />
        </div>
        {!isLast ? <span className="delegation-progress-log__line" /> : null}
      </div>

      <div className="delegation-progress-log__card">
        <div className="delegation-progress-log__card-header">
          <span className={`delegation-progress-log__status ${item.statusClassName}`}>{item.status}</span>
          <div className="delegation-progress-log__meta">
            <span>
              <Icon name="user-round" className="delegation-progress-log__meta-icon" />
              {item.author}
            </span>
            <span>
              <Icon name="clock" className="delegation-progress-log__meta-icon" />
              {item.time}
            </span>
          </div>
        </div>

        <div className="delegation-progress-log__section">
          <span>Nội dung trao đổi</span>
          <p>{item.discussion}</p>
        </div>

        <div className="delegation-progress-log__section">
          <span>Bước tiếp theo</span>
          <p>{item.nextStep}</p>
        </div>

        <div className="delegation-progress-log__section">
          <span>Đối tác</span>
          <div className="delegation-progress-log__partners">
            {item.partners.map((partner) => (
              <span key={`${item.id}-${partner}`} className="delegation-progress-log__partner-chip">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProgressEntryModal({ delegation, form, onChange, onTogglePartner, onClose, onSubmit }) {
  const partnerOptions = delegation.partners?.length
    ? delegation.partners.map((partner) => partner.name)
    : [delegation.primaryPartner || delegation.title || "Đối tác"];
  const stageOptions = ["Đã liên hệ", "Đang đánh giá", "Ký MOU"];
  const isSubmitDisabled = !form.partnerIds.length || !form.stage || !form.discussion.trim();

  return (
    <div className="delegation-minutes-upload__backdrop delegation-progress-entry-modal__backdrop" role="presentation" onClick={onClose}>
      <div className="delegation-minutes-upload__modal delegation-progress-entry-modal" role="dialog" aria-modal="true" aria-label="Thêm tiến độ mới" onClick={(event) => event.stopPropagation()}>
        <div className="delegation-minutes-upload__header delegation-progress-entry-modal__header">
          <div className="delegation-progress-entry-modal__heading">
            <h2>Thêm tiến độ mới</h2>
            <p>Ghi nhận trao đổi và các bước tiếp theo cho đoàn</p>
          </div>
          <button type="button" aria-label="Đóng popup" onClick={onClose}>
            <Icon name="x" className="delegation-minutes-upload__close-icon" />
          </button>
        </div>

        <div className="delegation-minutes-upload__body delegation-progress-entry-modal__body">
          <label className="delegation-minutes-upload__field">
            <span>Chọn các đối tác *</span>
            <div className="delegation-progress-entry-modal__partner-list">
              {partnerOptions.map((partner) => {
                const isSelected = form.partnerIds.includes(partner);

                return (
                  <button
                    key={partner}
                    className={`delegation-progress-entry-modal__partner${isSelected ? " delegation-progress-entry-modal__partner--selected" : ""}`}
                    type="button"
                    onClick={() => onTogglePartner(partner)}
                  >
                    {partner}
                  </button>
                );
              })}
            </div>
          </label>

          <label className="delegation-minutes-upload__field">
            <span>Giai đoạn *</span>
            <div className="delegation-schedule-form-select">
              <select value={form.stage} onChange={(event) => onChange("stage", event.target.value)}>
                <option value="">Chọn giai đoạn...</option>
                {stageOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" className="delegation-schedule-form-select__icon" />
            </div>
            <small className="delegation-progress-entry-modal__hint">Chọn giai đoạn hiện tại của đoàn</small>
          </label>

          <label className="delegation-minutes-upload__field">
            <span>Nội dung trao đổi *</span>
            <div className="delegation-schedule-form-textarea">
              <textarea rows="4" value={form.discussion} onChange={(event) => onChange("discussion", event.target.value)} placeholder="Ghi lại nội dung cuộc trao đổi, thảo luận..." />
            </div>
          </label>

          <label className="delegation-minutes-upload__field">
            <span>Bước tiếp theo</span>
            <div className="delegation-schedule-form-textarea">
              <textarea rows="4" value={form.nextStep} onChange={(event) => onChange("nextStep", event.target.value)} placeholder="Các hành động cần thực hiện tiếp theo..." />
            </div>
          </label>
        </div>

        <div className="delegation-minutes-upload__footer">
          <button className="delegation-minutes-upload__button delegation-minutes-upload__button--secondary" type="button" onClick={onClose}>Hủy</button>
          <button className={`delegation-minutes-upload__button delegation-minutes-upload__button--primary${isSubmitDisabled ? " delegation-minutes-upload__button--disabled" : ""}`} type="button" disabled={isSubmitDisabled} onClick={onSubmit}>
            <Icon name="plus" className="delegation-progress-log__add-icon" />
            <span>Thêm tiến độ</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ProgressTrackingTabContent({ delegation }) {
  const [entries, setEntries] = useState(() => buildDelegationProgressEntries(delegation));
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [form, setForm] = useState(createProgressEntryForm());

  useEffect(() => {
    setEntries(buildDelegationProgressEntries(delegation));
    setIsCreateModalOpen(false);
    setForm(createProgressEntryForm());
  }, [delegation]);

  const handleChange = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const handleTogglePartner = (partner) => {
    setForm((current) => ({
      ...current,
      partnerIds: current.partnerIds.includes(partner)
        ? current.partnerIds.filter((item) => item !== partner)
        : [...current.partnerIds, partner],
    }));
  };
  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
    setForm(createProgressEntryForm());
  };
  const handleSubmit = () => {
    setEntries((current) => [buildProgressEntryFromForm(form, delegation), ...current]);
    handleCloseModal();
  };

  if (isOverviewOnlyDelegation(delegation)) {
    return (
      <>
        <DelegationTabEmptyState
          {...TAB_EMPTY_STATE.progress}
          onPrimary={() => setIsCreateModalOpen(true)}
        />
        {isCreateModalOpen ? <ProgressEntryModal delegation={delegation} form={form} onChange={handleChange} onTogglePartner={handleTogglePartner} onClose={handleCloseModal} onSubmit={handleSubmit} /> : null}
      </>
    );
  }

  return (
    <>
      <section className="delegation-progress-log">
        <div className="delegation-progress-log__header">
          <div className="delegation-progress-log__title">
            <div className="delegation-progress-log__heading">
              <Icon name="note" className="delegation-progress-log__heading-icon" />
              <h2>Nhật ký Follow-up</h2>
            </div>
            <p>Lịch sử trao đổi và các bước tiếp theo cho đoàn</p>
          </div>

          <button className="delegation-progress-log__add" type="button" onClick={() => setIsCreateModalOpen(true)}>
            <Icon name="plus" className="delegation-progress-log__add-icon" />
            <span>Thêm tiến độ</span>
          </button>
        </div>

        <div className="delegation-progress-log__timeline">
          {entries.map((item, index) => (
            <DelegationProgressEntry key={item.id} item={item} isLast={index === entries.length - 1} />
          ))}
        </div>
      </section>

      {isCreateModalOpen ? <ProgressEntryModal delegation={delegation} form={form} onChange={handleChange} onTogglePartner={handleTogglePartner} onClose={handleCloseModal} onSubmit={handleSubmit} /> : null}
    </>
  );
}

function DocumentUploadModal({ onClose, scheduleItems = [] }) {
  const [fileName, setFileName] = useState("");
  const [description, setDescription] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [viewerQuery, setViewerQuery] = useState("");
  const [allowExternalViewers, setAllowExternalViewers] = useState(true);
  const isSubmitDisabled = !fileName;

  return (
    <div className="delegation-document-upload-drawer__backdrop" role="presentation" onClick={onClose}>
      <aside className="delegation-document-upload-drawer" role="dialog" aria-modal="true" aria-label="Tải lên tài liệu" onClick={(event) => event.stopPropagation()}>
        <div className="delegation-document-upload-drawer__body">
          <label className="delegation-document-upload-drawer__field delegation-document-upload-drawer__field--file">
            <span className="delegation-document-upload-drawer__label">Tài liệu <strong>*</strong></span>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
              onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
            />
            <div className="delegation-document-upload-drawer__dropzone">
              <Icon name="upload" className="delegation-document-upload-drawer__dropzone-icon" />
              <p>
                <span>Kéo thả file vào đây hoặc </span>
                <strong>chọn file</strong>
              </p>
              <small>Hỗ trợ: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX (tối đa 50MB)</small>
              {fileName ? <em>{fileName}</em> : null}
            </div>
          </label>

          <div className="delegation-document-upload-drawer__divider" />

          <label className="delegation-document-upload-drawer__field">
            <span className="delegation-document-upload-drawer__label">Mô tả (không bắt buộc)</span>
            <textarea
              className="delegation-document-upload-drawer__textarea"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Nhập mô tả ngắn gọn về tài liệu..."
            />
          </label>

          <div className="delegation-document-upload-drawer__divider" />

          <label className="delegation-document-upload-drawer__field">
            <span className="delegation-document-upload-drawer__label">Buổi làm việc</span>
            <div className="delegation-document-upload-drawer__select">
              <select value={sessionId} onChange={(event) => setSessionId(event.target.value)}>
                <option value="">Chọn buổi làm việc</option>
                {scheduleItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" className="delegation-document-upload-drawer__select-icon" />
            </div>
            <small className="delegation-document-upload-drawer__hint">Gắn tài liệu với một buổi làm việc cụ thể trong lịch trình</small>
          </label>

          <div className="delegation-document-upload-drawer__divider" />

          <section className="delegation-document-upload-drawer__access" aria-label="Quyền truy cập">
            <div className="delegation-document-upload-drawer__field">
              <span className="delegation-document-upload-drawer__label">Quyền truy cập</span>
              <div className="delegation-document-upload-drawer__default-access">
                <Icon name="users" className="delegation-document-upload-drawer__default-access-icon" />
                <span>Mặc định: Tất cả thành viên trong đoàn</span>
              </div>
            </div>

            <div className="delegation-document-upload-drawer__external-access">
              <div className="delegation-document-upload-drawer__external-copy">
                <Icon name="user-plus" className="delegation-document-upload-drawer__external-icon" />
                <div>
                  <strong>Thêm người xem ngoài đoàn</strong>
                  <span>Chia sẻ với người dùng không trong đoàn</span>
                </div>
              </div>
              <button
                className={`delegation-document-upload-drawer__switch${allowExternalViewers ? " delegation-document-upload-drawer__switch--on" : ""}`}
                type="button"
                aria-pressed={allowExternalViewers}
                onClick={() => setAllowExternalViewers((value) => !value)}
              >
                <span />
              </button>
            </div>

            <label className="delegation-document-upload-drawer__viewer-search">
              <span>Tìm và thêm người xem</span>
              <div>
                <Icon name="search" className="delegation-document-upload-drawer__viewer-search-icon" />
                <input
                  type="search"
                  value={viewerQuery}
                  onChange={(event) => setViewerQuery(event.target.value)}
                  placeholder="Tìm theo tên..."
                />
              </div>
            </label>
          </section>
        </div>

        <footer className="delegation-document-upload-drawer__footer">
          <button className="delegation-document-upload-drawer__button delegation-document-upload-drawer__button--secondary" type="button" onClick={onClose}>Hủy</button>
          <button
            className={`delegation-document-upload-drawer__button delegation-document-upload-drawer__button--primary${isSubmitDisabled ? " delegation-document-upload-drawer__button--disabled" : ""}`}
            type="button"
            disabled={isSubmitDisabled}
            onClick={onClose}
          >
            <Icon name="upload" className="delegation-document-upload-drawer__button-icon" />
            <span>Tải lên tài liệu</span>
          </button>
        </footer>
      </aside>
    </div>
  );
}

function DocumentListEmpty({ isFiltered = false, onOpenUpload }) {
  if (!isFiltered) {
    return (
      <DelegationTabEmptyState
        {...TAB_EMPTY_STATE.documents}
        onPrimary={onOpenUpload}
      />
    );
  }

  return (
    <section className="delegation-detail-card delegation-detail-card--placeholder">
      <div className="delegation-detail-placeholder">
        <Icon name="note" className="delegation-detail-placeholder__icon" />
        <h2>Tài liệu</h2>
        <p>Không tìm thấy tài liệu phù hợp với bộ lọc hiện tại.</p>
        <p>Thử thay đổi người tải lên, buổi làm việc hoặc từ khóa tìm kiếm để xem thêm kết quả.</p>
      </div>
    </section>
  );
}

function DocumentTabContent({ delegation }) {
  const documents = useMemo(() => buildDelegationDocuments(delegation), [delegation]);
  const isActiveDocumentList = delegation.status === "active";
  const [searchQuery, setSearchQuery] = useState("");
  const [sessionFilter, setSessionFilter] = useState("Tất cả buổi làm việc");
  const [uploaderFilter, setUploaderFilter] = useState("Tất cả người tải lên");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [selectedVersionId, setSelectedVersionId] = useState(null);
  const [detailPanel, setDetailPanel] = useState("versions");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    setSearchQuery("");
    setSessionFilter("Tất cả buổi làm việc");
    setUploaderFilter("Tất cả người tải lên");
    setPageSize(5);
    setCurrentPage(1);
    setSelectedDocument(null);
    setSelectedVersionId(null);
    setDetailPanel("versions");
    setIsUploadModalOpen(false);
  }, [delegation.id]);

  const sessionOptions = useMemo(
    () => ["Tất cả buổi làm việc", ...new Set(documents.map((item) => item.meeting).filter(Boolean))],
    [documents]
  );

  const uploaderOptions = useMemo(
    () => ["Tất cả người tải lên", ...new Set(documents.map((item) => item.uploader).filter(Boolean))],
    [documents]
  );

  const filteredDocuments = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return documents.filter((item) => {
      const matchesSearch = !keyword || [item.title, item.fileName, item.shortDescription, item.description, item.meeting, item.uploader].filter(Boolean).some((val) => val.toLowerCase().includes(keyword));
      const matchesSession = isActiveDocumentList || sessionFilter === "Tất cả buổi làm việc" || item.meeting === sessionFilter;
      const matchesUploader = uploaderFilter === "Tất cả người tải lên" || item.uploader === uploaderFilter;
      return matchesSearch && matchesSession && matchesUploader;
    });
  }, [documents, isActiveDocumentList, searchQuery, sessionFilter, uploaderFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDocuments.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const visibleDocuments = filteredDocuments.slice((safePage - 1) * pageSize, safePage * pageSize);
  const firstPageNumber = Math.min(Math.max(1, safePage - 1), Math.max(1, totalPages - 2));
  const pageNumbers = Array.from({ length: Math.min(3, totalPages) }, (_, index) => firstPageNumber + index);

  const detailData = selectedDocument ? buildDelegationDocumentDetail(selectedDocument, delegation, documents) : null;

  const handleOpenDetail = (item) => {
    setSelectedDocument(item);
    setSelectedVersionId(item.id);
    setDetailPanel("versions");
  };

  const handleCloseDetail = () => {
    setSelectedDocument(null);
    setSelectedVersionId(null);
    setDetailPanel("versions");
  };

  if (isOverviewOnlyDelegation(delegation)) {
    return (
      <>
        <DocumentListEmpty onOpenUpload={() => setIsUploadModalOpen(true)} />
        {isUploadModalOpen ? <DocumentUploadModal scheduleItems={delegation.scheduleItems || []} onClose={() => setIsUploadModalOpen(false)} /> : null}
      </>
    );
  }

  if (detailData) {
    return (
      <DelegationDocumentDetailView
        detail={detailData}
        activeVersionId={selectedVersionId}
        panel={detailPanel}
        onChangePanel={setDetailPanel}
        onChangeVersion={setSelectedVersionId}
        onBack={handleCloseDetail}
      />
    );
  }

  return (
    <section className={`delegation-document-list${isActiveDocumentList ? " delegation-document-list--active" : ""}`}>
      <div className="delegation-document-list__toolbar">
        <label className="delegation-action-items-search delegation-document-list__search">
          <Icon name="search" className="delegation-action-items-search__icon" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => { setSearchQuery(event.target.value); setCurrentPage(1); }}
            placeholder="Tìm kiếm tài liệu..."
            aria-label="Tìm kiếm tài liệu"
          />
        </label>

        <div className="document-filters delegation-document-list__filters">
          {!isActiveDocumentList ? (
            <>
              <div className="document-filters__label">
                <Icon name="filter" className="document-filters__label-icon" />
                <span>Lọc:</span>
              </div>

              <label className="document-filter delegation-document-list__filter">
                <select value={sessionFilter} onChange={(event) => { setSessionFilter(event.target.value); setCurrentPage(1); }}>
                  {sessionOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <Icon name="chevron-down" className="document-filter__icon" />
              </label>
            </>
          ) : null}

          <label className="document-filter delegation-document-list__filter">
            <select value={uploaderFilter} onChange={(event) => { setUploaderFilter(event.target.value); setCurrentPage(1); }}>
              {uploaderOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="document-filter__icon" />
          </label>
        </div>

        <button className="document-page__upload-button" type="button" onClick={() => setIsUploadModalOpen(true)}>
          <Icon name="upload" className="document-page__upload-icon" />
          <span>Upload tài liệu</span>
        </button>
      </div>

      <div className="delegation-document-list__table-wrap">
        <table className="delegation-document-list__table">
          <thead>
            <tr>
              <th>Tên file</th>
              <th>Mô tả</th>
              <th>Buổi làm việc</th>
              <th>Người tải lên</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {visibleDocuments.map((item) => (
              <DelegationDocumentRow
                key={item.id}
                item={item}
                isActiveLayout={isActiveDocumentList}
                onOpenDetail={handleOpenDetail}
                onOpenUpload={() => setIsUploadModalOpen(true)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="delegation-document-list__pagination">
        <div className="delegation-document-list__page-size">
          <span>Hiển thị</span>
          <label className="action-item-page-size__select">
            <select value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setCurrentPage(1); }}>
              {[5, 10, 15].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="action-item-page-size__icon" />
          </label>
          <span>mục</span>
        </div>

        <div className="document-pagination">
          <button className="document-pagination__nav" type="button" disabled={safePage === 1} onClick={() => setCurrentPage((value) => Math.max(1, value - 1))}>
            <Icon name="arrow-left" className="document-pagination__icon" />
            <span>Trước</span>
          </button>
          {pageNumbers.map((pageNumber) => (
            <button
              key={pageNumber}
              className={`document-pagination__page${pageNumber === safePage ? " document-pagination__page--active" : ""}`}
              type="button"
              onClick={() => setCurrentPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}
          <button className="document-pagination__nav" type="button" disabled={safePage === totalPages} onClick={() => setCurrentPage((value) => Math.min(totalPages, value + 1))}>
            <span>Sau</span>
            <Icon name="chevron-right" className="document-pagination__icon" />
          </button>
        </div>

        <div className="delegation-document-list__total">{`Tổng: ${filteredDocuments.length} mục`}</div>
      </div>

      {isUploadModalOpen ? <DocumentUploadModal scheduleItems={delegation.scheduleItems || []} onClose={() => setIsUploadModalOpen(false)} /> : null}
    </section>
  );
}

function PlaceholderTab({ label }) {
  return (
    <section className="delegation-detail-card delegation-detail-card--placeholder">
      <div className="delegation-detail-placeholder">
        <Icon name="note" className="delegation-detail-placeholder__icon" />
        <h2>{label}</h2>
      </div>
    </section>
  );
}

function OverviewTabContent({ delegation }) {
  return <OverviewPanel delegation={delegation} />;
}

function PlaceholderTabContent({ label }) {
  return <PlaceholderTab label={label} />;
}

export function ManagerReviewSheet({
  delegation,
  onBack,
  onApprove,
  onRequestRevision,
  onCancelDelegation,
}) {
  const [dialogType, setDialogType] = useState(null);
  const [dialogValue, setDialogValue] = useState("");
  const participantMembers = delegation.participantMembers?.length
    ? delegation.participantMembers
    : buildParticipantMembers(delegation.members);
  const partners = delegation.partners?.length
    ? delegation.partners.map((partner) => partner.name)
    : [delegation.primaryPartner || delegation.title];
  const dialogTitle = delegation.title || delegation.primaryPartner;
  const isRevisionDialog = dialogType === "revision";
  const isCancelDialog = dialogType === "cancel";
  const isApproveDialog = dialogType === "approve";
  const isSubmitDisabled = (isRevisionDialog || isCancelDialog) && !dialogValue.trim();

  const openDialog = (type) => {
    setDialogType(type);
    setDialogValue("");
  };

  const closeDialog = () => {
    setDialogType(null);
    setDialogValue("");
  };

  const handleConfirmAction = () => {
    if (isSubmitDisabled) {
      return;
    }

    if (isApproveDialog) {
      onApprove?.(dialogValue.trim());
    }

    if (isRevisionDialog) {
      onRequestRevision?.(dialogValue.trim());
    }

    if (isCancelDialog) {
      onCancelDelegation?.(dialogValue.trim());
    }

    closeDialog();
  };

  return (
    <main className="delegation-review-overlay" role="presentation" onClick={onBack}>
      <section
        className="delegation-review-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Chi tiết đoàn chờ duyệt"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="delegation-review-sheet__close" type="button" onClick={onBack} aria-label="Đóng">
          <Icon name="x" className="delegation-review-sheet__close-icon" />
        </button>

        <header className="delegation-review-sheet__header">
          <div className="delegation-review-sheet__heading">
            <h1>{delegation.title || delegation.primaryPartner}</h1>
            <span className="delegation-review-sheet__status">Chờ duyệt</span>
          </div>

          <div className="delegation-review-sheet__actions">
            <button className="manager-inline-action manager-inline-action--primary" type="button" onClick={() => openDialog("approve")}>
              <Icon name="check" className="delegation-review-sheet__action-icon" />
              <span>Phê duyệt</span>
            </button>
            <button className="manager-inline-action manager-inline-action--ghost" type="button" onClick={() => openDialog("revision")}>
              <Icon name="edit-2" className="delegation-review-sheet__action-icon" />
              <span>Yêu cầu chỉnh sửa</span>
            </button>
            <button className="delegation-review-sheet__danger" type="button" onClick={() => openDialog("cancel")}>
              <Icon name="x" className="delegation-review-sheet__action-icon" />
              <span>Hủy đoàn</span>
            </button>
          </div>
        </header>

        <div className="delegation-review-sheet__body">
          <section className="delegation-review-card">
            <div className="delegation-review-card__title">
              <Icon name="note" className="delegation-review-card__title-icon" />
              <h2>Thông tin chung</h2>
            </div>

            <div className="delegation-review-grid">
              <div className="delegation-review-field">
                <span>Mã đoàn</span>
                <strong>{delegation.id}</strong>
              </div>
              <div className="delegation-review-field delegation-review-field--full">
                <span>Tên đoàn</span>
                <strong>{delegation.primaryPartner || delegation.title}</strong>
              </div>
              <div className="delegation-review-field">
                <span>Đơn vị chủ trì</span>
                <strong>{delegation.organization || delegation.department}</strong>
              </div>
              <div className="delegation-review-field">
                <span>Ngày bắt đầu</span>
                <strong>{delegation.dateRange?.split(" - ")[0] || "Chưa xác định"}</strong>
              </div>
              <div className="delegation-review-field">
                <span>Ngày kết thúc</span>
                <strong>{delegation.dateRange?.split(" - ")[1] || "Chưa xác định"}</strong>
              </div>
            </div>
          </section>

          <section className="delegation-review-card">
            <div className="delegation-review-card__caption">Thành viên tham gia</div>
            <div className="delegation-review-member-list">
              {participantMembers.map((member) => (
                <article key={`${member.name}-${member.email}`} className="delegation-review-member-chip">
                  <strong>{member.name}</strong>
                  <span>{member.email}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="delegation-review-card">
            <div className="delegation-review-card__caption">Đối tác</div>
            <div className="delegation-review-partner-list">
              {partners.map((partner) => (
                <span key={partner} className="delegation-review-partner-chip">
                  {partner}
                </span>
              ))}
            </div>
          </section>

          <section className="delegation-review-card">
            <div className="delegation-review-card__title delegation-review-card__title--plain">
              <h2>Nội dung chính</h2>
            </div>
            <div className="delegation-review-content-box">
              <p>{delegation.summary}</p>
            </div>
          </section>

          <section className="delegation-review-card delegation-review-card--meta">
            <div className="delegation-review-meta-item">
              <div className="delegation-review-meta-label">
                <Icon name="user-round" className="delegation-review-meta-icon" />
                <span>Người tạo đoàn</span>
              </div>
              <strong>{delegation.createdBy || delegation.ownerName}</strong>
            </div>
            <div className="delegation-review-meta-item">
              <div className="delegation-review-meta-label">
                <Icon name="clock" className="delegation-review-meta-icon" />
                <span>Thời gian tạo</span>
              </div>
              <strong>{delegation.createdAt}</strong>
            </div>
          </section>
        </div>
      </section>

      {dialogType ? (
        <div className="delegation-review-dialog-backdrop" role="presentation" onClick={closeDialog}>
          <section
            className="delegation-review-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={
              isApproveDialog ? "Phê duyệt đoàn" : isRevisionDialog ? "Yêu cầu chỉnh sửa" : "Hủy đoàn"
            }
            onClick={(event) => event.stopPropagation()}
          >
            <div className="delegation-review-dialog__content">
              <div className="delegation-review-dialog__heading">
                <h2>{isApproveDialog ? "Phê duyệt đoàn" : isRevisionDialog ? "Yêu cầu chỉnh sửa" : "Hủy đoàn"}</h2>
                <p>
                  {isApproveDialog ? (
                    <>
                      Bạn có chắc chắn muốn phê duyệt đoàn <strong>"{dialogTitle}"</strong>?
                    </>
                  ) : null}
                  {isRevisionDialog ? (
                    <>
                      Vui lòng nhập lý do yêu cầu chỉnh sửa cho đoàn <strong>"{dialogTitle}"</strong>
                    </>
                  ) : null}
                  {isCancelDialog ? (
                    <>
                      Vui lòng nhập lý do hủy đoàn <strong>"{dialogTitle}"</strong>. Thao tác này không thể hoàn tác.
                    </>
                  ) : null}
                </p>
              </div>

              <label className="delegation-review-dialog__field">
                <span>
                  {isApproveDialog ? "Ghi chú (tùy chọn)" : isRevisionDialog ? "Lý do" : "Lý do hủy"}
                  {isRevisionDialog || isCancelDialog ? <strong> *</strong> : null}
                </span>
                <div className="delegation-review-dialog__textarea">
                  <textarea
                    rows="3"
                    value={dialogValue}
                    onChange={(event) => setDialogValue(event.target.value)}
                    placeholder={
                      isApproveDialog
                        ? "Nhập ghi chú nếu cần..."
                        : isRevisionDialog
                          ? "Nhập lý do yêu cầu chỉnh sửa..."
                          : "Nhập lý do hủy đoàn..."
                    }
                  />
                </div>
              </label>
            </div>

            <div className="delegation-review-dialog__actions">
              <button className="delegation-review-dialog__button delegation-review-dialog__button--secondary" type="button" onClick={closeDialog}>
                Hủy
              </button>
              <button
                className={`delegation-review-dialog__button ${isApproveDialog
                    ? "delegation-review-dialog__button--approve"
                    : isRevisionDialog
                      ? "delegation-review-dialog__button--revision"
                      : "delegation-review-dialog__button--cancel"
                  }${isSubmitDisabled ? " delegation-review-dialog__button--disabled" : ""}`}
                type="button"
                disabled={isSubmitDisabled}
                onClick={handleConfirmAction}
              >
                {isApproveDialog ? (
                  <>
                    <Icon name="check" className="delegation-review-dialog__button-icon" />
                    <span>Phê duyệt</span>
                  </>
                ) : null}
                {isRevisionDialog ? (
                  <>
                    <Icon name="x" className="delegation-review-dialog__button-icon" />
                    <span>Gửi yêu cầu</span>
                  </>
                ) : null}
                {isCancelDialog ? <span>Xác nhận hủy</span> : null}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}

export function DelegationDetailView({
  delegation,
  allDelegations,
  role = "staff",
  onBack,
  onEditDelegation,
  onApprove,
  onRequestRevision,
  onCancelDelegation,
}) {
  const [activeTab, setActiveTab] = useState("Tổng quan");
  const statusMeta = STATUS_META[delegation.status] || STATUS_META.draft;
  const isManagerReview = role === "manager" && delegation.status === "pending";

  useEffect(() => {
    setActiveTab("Tổng quan");
  }, [delegation.id]);

  if (isManagerReview) {
    return (
      <ManagerReviewSheet
        delegation={delegation}
        onBack={onBack}
        onApprove={onApprove}
        onRequestRevision={onRequestRevision}
        onCancelDelegation={onCancelDelegation}
      />
    );
  }

  return (
    <main className="delegation-detail-page">
      <section className="delegation-detail-topbar">
        <div className="delegation-detail-topbar__primary">
          <button className="delegation-back-button" type="button" onClick={onBack}>
            <Icon name="arrow-left" className="delegation-back-button__icon" />
            <span>Quay lại</span>
          </button>

          <div className="delegation-detail-heading">
            <div className="delegation-detail-heading__title-row">
              <h1>{`[${delegation.id}] - ${delegation.primaryPartner}`}</h1>
              <span className={`delegation-status ${statusMeta.className}`}>{statusMeta.label}</span>
            </div>
            {isManagerReview ? (
              <p className="delegation-detail-heading__review-note">
                Hồ sơ này đang chờ quản lý xem xét và phản hồi cho staff phụ trách.
              </p>
            ) : null}
          </div>
        </div>

      </section>

      <section className="delegation-detail-body">
        <div className="delegation-detail-tabs" role="tablist" aria-label="Chi tiết đoàn đến">
          {DETAIL_TABS.map((tab) => (
            <button key={tab} className={`delegation-detail-tabs__item${tab === activeTab ? " delegation-detail-tabs__item--active" : ""}`} type="button" role="tab" aria-selected={tab === activeTab} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Tổng quan" ? <OverviewTabContent delegation={delegation} /> : null}
        {activeTab === "Lịch trình" ? <ScheduleTabContent delegation={delegation} allDelegations={allDelegations} /> : null}
        {activeTab === "Biên bản" ? <MinutesTabContent delegation={delegation} /> : null}
        {activeTab === "Đầu việc" ? <ActionItemsTabContent delegation={delegation} /> : null}
        {activeTab === "Tài liệu" ? <DocumentTabContent delegation={delegation} /> : null}
        {activeTab === "Theo dõi tiến độ" ? <ProgressTrackingTabContent delegation={delegation} /> : null}
        {!["Tổng quan", "Lịch trình", "Biên bản", "Đầu việc", "Tài liệu", "Theo dõi tiến độ"].includes(activeTab) ? <PlaceholderTabContent label={activeTab} /> : null}
      </section>
    </main>
  );
}
