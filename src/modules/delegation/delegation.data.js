export const STATUS_META = {
  draft: { label: "Bản nháp", className: "delegation-status--draft" },
  pending: { label: "Đang chờ duyệt", className: "delegation-status--pending" },
  revision: { label: "Cần chỉnh sửa", className: "delegation-status--revision" },
  approved: { label: "Đã phê duyệt", className: "delegation-status--approved" },
  active: { label: "Đang diễn ra", className: "delegation-status--active" },
  completed: { label: "Đã kết thúc", className: "delegation-status--completed" },
  cancelled: { label: "Đã hủy", className: "delegation-status--cancelled" },
};

export const FILTER_OPTIONS = [
  { value: "all", label: "Tất cả" },
  { value: "pending", label: "Đang chờ duyệt" },
  { value: "active", label: "Đang diễn ra" },
  { value: "approved", label: "Đã phê duyệt" },
  { value: "revision", label: "Cần chỉnh sửa" },
  { value: "completed", label: "Đã kết thúc" },
  { value: "cancelled", label: "Đã hủy" },
  { value: "draft", label: "Bản nháp" },
];

export const PAGE_SIZE_OPTIONS = [6, 9, 12];

export const UNIT_OPTIONS = [
  "Sở Kế hoạch và Đầu tư",
  "Sở Khoa học và Công nghệ",
  "Sở Tài chính",
  "Sở Công Thương",
  "Ban Quản lý Khu công nghệ cao",
  "Ban Xúc tiến và Hỗ trợ đầu tư",
];

export const PARTNER_OPTIONS = [
  "Intel Vietnam Technology",
  "Microsoft Vietnam Cloud Center",
  "Bosch Automotive Vietnam",
  "Bosch Group – Trung tâm R&D công nghệ ô tô",
  "Samsung Electronics Vietnam",
  "Siemens AG",
  "Airbus",
  "Hitachi",
];

export const PARTICIPANT_OPTIONS = [
  "Nguyễn Minh Tuấn",
  "Trần Đức Anh",
  "Lê Hoàng Nam",
  "Phạm Quang Huy",
  "Võ Thanh Bình",
  "Nguyễn Văn An",
  "Trần Thị Bình",
  "Lê Văn Cường",
];

export function createDefaultForm() {
  return {
    id: "DN-IPA-IN-2026-XXX",
    title: "",
    units: [],
    partners: [],
    participants: [],
    startDate: "",
    endDate: "",
    summary: "",
  };
}

export function createFormFromDelegation(delegation) {
  return {
    id: delegation.id,
    title: delegation.title,
    units: delegation.participatingUnits || [],
    partners: delegation.partners.map((partner) => partner.name),
    participants: delegation.participantMembers?.map((member) => member.name) || [],
    startDate: delegation.startDate || "",
    endDate: delegation.endDate || "",
    summary: delegation.summary || "",
  };
}

export function deriveBadge(country) {
  const badgeMap = {
    "Nhật Bản": "JP",
    "Hàn Quốc": "KR",
    "Đức": "DE",
    "Hoa Kỳ": "US",
    "Pháp": "FR",
    "Việt Nam": "VN",
  };

  return badgeMap[country] || "QT";
}

export function deriveCountry(partner) {
  if (!partner) return "Quốc tế";
  if (partner.includes("Samsung") || partner.includes("LG") || partner.includes("Hyundai")) return "Hàn Quốc";
  if (partner.includes("Toyota") || partner.includes("Hitachi") || partner.includes("FPT")) return "Nhật Bản";
  if (partner.includes("Siemens") || partner.includes("Bosch")) return "Đức";
  if (partner.includes("Intel") || partner.includes("NVIDIA") || partner.includes("Microsoft")) return "Hoa Kỳ";
  if (partner.includes("Airbus")) return "Pháp";
  if (partner.includes("Vietnam")) return "Việt Nam";
  return "Quốc tế";
}

export function inferTags(summary) {
  const combined = summary.toLowerCase();
  const tags = [];

  if (combined.includes("đầu tư") || combined.includes("xúc tiến")) tags.push("Đầu tư");
  if (combined.includes("công nghệ") || combined.includes("r&d") || combined.includes("dữ liệu")) tags.push("Công nghệ");
  if (combined.includes("ô tô") || combined.includes("xe điện")) tags.push("Ô tô");
  if (combined.includes("chip") || combined.includes("bán dẫn")) tags.push("Bán dẫn");
  if (combined.includes("logistics") || combined.includes("hàng không")) tags.push("Logistics");

  return tags.length ? tags.slice(0, 2) : ["Hợp tác"];
}

export function formatDateRange(startDate, endDate) {
  if (!startDate || !endDate) return "Chưa xác định";

  const format = (value) => {
    const [year, month, day] = value.split("-");
    return `${day}/${month}/${year}`;
  };

  return `${format(startDate)} - ${format(endDate)}`;
}

function parseDateOnly(value) {
  if (!value) return null;

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  const displayMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (displayMatch) {
    const [, day, month, year] = displayMatch;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  return null;
}

function getDelegationDateBounds(delegation) {
  const explicitStartDate = parseDateOnly(delegation.startDate);
  const explicitEndDate = parseDateOnly(delegation.endDate);

  if (explicitStartDate || explicitEndDate) {
    return {
      startDate: explicitStartDate || explicitEndDate,
      endDate: explicitEndDate || explicitStartDate,
    };
  }

  const [rangeStart, rangeEnd] = (delegation.dateRange || "").split(/\s+-\s+/);
  const startDate = parseDateOnly(rangeStart);
  const endDate = parseDateOnly(rangeEnd);

  return {
    startDate: startDate || endDate,
    endDate: endDate || startDate,
  };
}

export function getEffectiveDelegationStatus(delegation, referenceDate = new Date()) {
  if (!delegation || delegation.status !== "approved") {
    return delegation?.status || "draft";
  }

  const { startDate, endDate } = getDelegationDateBounds(delegation);
  if (!startDate || !endDate) {
    return delegation.status;
  }

  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  if (today >= startDate && today <= endDate) {
    return "active";
  }

  return delegation.status;
}

export function applyEffectiveDelegationStatus(delegation, referenceDate = new Date()) {
  const effectiveStatus = getEffectiveDelegationStatus(delegation, referenceDate);

  if (effectiveStatus === delegation.status) {
    return delegation;
  }

  return {
    ...delegation,
    sourceStatus: delegation.status,
    status: effectiveStatus,
  };
}

function createParticipants(names) {
  return names.map((name) => ({
    name,
    email: `${name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")}@gov.vn`,
  }));
}

function createPartners(names) {
  return names.map((name) => {
    const country = deriveCountry(name);
    return {
      name,
      country,
      countryBadge: deriveBadge(country),
      sector: inferTags(name).join(" - "),
    };
  });
}

function createScheduleItems(items) {
  return items.map((item, index) => ({
    order: index + 1,
    ...item,
  }));
}

function makeDelegation(data) {
  return {
    summary:
      "Khảo sát môi trường đầu tư và tìm hiểu chính sách ưu đãi của thành phố; trao đổi về quy hoạch, hạ tầng và thủ tục triển khai dự án. Thảo luận định hướng hợp tác đầu tư và các bước làm việc tiếp theo.",
    createdBy: "Nguyễn Văn A",
    approvedBy: "Nguyễn Văn B",
    ownerName: "Nguyễn Văn A",
    createdAt: "07:49 - 10/02/2026",
    submittedAt: "08:12 - 10/02/2026",
    approvedAt: "14:17 - 13/02/2026",
    organization: "IPA Đà Nẵng",
    participatingUnits: ["Sở Kế hoạch và Đầu tư"],
    partners: createPartners([data.primaryPartner || data.title]),
    participantMembers: createParticipants(["Nguyễn Văn An", "Trần Thị Bình", "Lê Văn Cường"]),
    startDate: "2026-03-05",
    endDate: "2026-03-08",
    scheduleItems: [],
    ...data,
  };
}

export const INITIAL_DELEGATIONS = [
  makeDelegation({
    id: "DN-IPA-IN-2026-001",
    title: "Tập đoàn FPT - Khảo sát đầu tư KCN",
    country: "Nhật Bản",
    badge: "JP",
    tags: ["Công nghệ"],
    dateRange: "15/02/2026 - 18/02/2026",
    members: 12,
    department: "Sở KH&ĐT",
    ownerInitials: "AN",
    status: "draft",
    primaryPartner: "Tập đoàn FPT",
    participatingUnits: ["Sở Kế hoạch và Đầu tư", "Ban Xúc tiến và Hỗ trợ đầu tư"],
    partners: createPartners(["Tập đoàn FPT", "Intel Vietnam Technology"]),
    participantMembers: createParticipants(["Nguyễn Minh Tuấn", "Trần Đức Anh", "Lê Hoàng Nam", "Phạm Quang Huy"]),
    startDate: "2026-02-15",
    endDate: "2026-02-18",
  }),
  makeDelegation({ id: "DN-IPA-IN-2026-002", title: "Samsung Electronics - Mở rộng nhà máy sản xuất", country: "Hàn Quốc", badge: "KR", tags: ["Điện tử"], dateRange: "20/02/2026 - 22/02/2026", members: 8, department: "Sở Công Thương", ownerInitials: "LV", status: "pending", primaryPartner: "Samsung Electronics" }),
  makeDelegation({
    id: "DN-IPA-IN-2026-003",
    title: "Siemens AG - Hợp tác đào tạo nhân lực",
    country: "Đức",
    badge: "DE",
    tags: ["Giáo dục"],
    dateRange: "01/03/2026 - 03/03/2026",
    members: 6,
    department: "Sở GD&ĐT",
    ownerInitials: "TH",
    status: "revision",
    primaryPartner: "Siemens AG",
    participatingUnits: ["Sở Khoa học và Công nghệ", "Sở Kế hoạch và Đầu tư"],
    partners: createPartners(["Siemens AG", "Microsoft Vietnam Cloud Center"]),
    participantMembers: createParticipants(["Nguyễn Minh Tuấn", "Lê Hoàng Nam", "Võ Thanh Bình"]),
    startDate: "2026-03-01",
    endDate: "2026-03-03",
  }),
  makeDelegation({
    id: "DN-IPA-IN-2026-004",
    title: "Bosch Group – Trung tâm R&D công nghệ ô tô",
    country: "Đức",
    badge: "DE",
    tags: ["Công nghệ", "Ô tô"],
    dateRange: "05/03/2026 - 08/03/2026",
    members: 6,
    department: "Sở KH&ĐT",
    ownerInitials: "MH",
    status: "approved",
    primaryPartner: "Bosch Group – Trung tâm R&D công nghệ ô tô",
    participatingUnits: ["Sở Kế hoạch và Đầu tư", "Sở Khoa học và Công nghệ", "Sở Tài chính"],
    partners: createPartners(["Intel Vietnam Technology", "Microsoft Vietnam Cloud Center", "Bosch Automotive Vietnam"]),
    participantMembers: createParticipants(["Nguyễn Minh Tuấn", "Trần Đức Anh", "Lê Hoàng Nam", "Phạm Quang Huy", "Võ Thanh Bình", "Võ Thanh Bình"]),
    startDate: "2026-03-05",
    endDate: "2026-03-08",
    scheduleItems: createScheduleItems([
      {
        id: "sch-bosch-1",
        title: "Lễ đón tiếp đoàn và giới thiệu tổng quan",
        dateLabel: "Chủ Nhật, 15 tháng 2, 2026",
        timeLabel: "09:00 - 10:30",
        location: "Sân bay Quốc tế Nội Bài, Hà Nội",
        owner: "Sở Ngoại Vụ",
        note: "Đón tiếp tại cổng quốc tế, chuẩn bị bảng tên và hoa tươi",
        updatedAt: "21:20:00 12/1/2026",
        status: "upcoming",
      },
      {
        id: "sch-bosch-2",
        title: "Làm việc với Sở KH&ĐT - Giới thiệu chính sách ưu đãi đầu tư",
        dateLabel: "Chủ Nhật, 15 tháng 2, 2026",
        timeLabel: "14:00 - 17:00",
        location: "Phòng họp A, Sở KH&ĐT, Hà Nội",
        owner: "Sở KH&ĐT",
        note: "Chuẩn bị tài liệu: chính sách ưu đãi đầu tư, quy hoạch KCN, số liệu kinh tế. Tài liệu song ngữ Nhật-Việt",
        updatedAt: "21:25:00 12/1/2026",
        status: "upcoming",
      },
      {
        id: "sch-bosch-3",
        title: "Khảo sát trung tâm R&D và hạ tầng công nghệ",
        dateLabel: "Thứ Hai, 16 tháng 2, 2026",
        timeLabel: "09:30 - 11:30",
        location: "Khu công nghệ cao Hòa Lạc, Hà Nội",
        owner: "Sở Khoa học và Công nghệ",
        note: "Chuẩn bị lộ trình tham quan và đầu mối kỹ thuật phụ trách từng trạm dừng.",
        updatedAt: "18:05:00 13/1/2026",
        status: "upcoming",
      },
    ]),
  }),
  makeDelegation({ id: "DN-IPA-IN-2026-005", title: "Intel Corporation - Dự án nhà máy chip bán dẫn", country: "Hoa Kỳ", badge: "US", tags: ["Bán dẫn", "Công nghệ"], dateRange: "10/01/2026 - 15/01/2026", members: 15, department: "Sở KH&ĐT", ownerInitials: "PT", status: "active", primaryPartner: "Intel Corporation", scheduleItems: createScheduleItems([{ id: "sch-intel-1", title: "Phiên làm việc kỹ thuật với ban quản lý dự án", dateLabel: "Thứ Tư, 12 tháng 1, 2026", timeLabel: "08:30 - 10:30", location: "Phòng họp tầng 5, IPA Đà Nẵng", owner: "Sở KH&ĐT", note: "Rà soát timeline pháp lý và mốc giải phóng mặt bằng cập nhật.", updatedAt: "09:45:00 12/1/2026", status: "in-progress" }, { id: "sch-intel-2", title: "Khảo sát thực địa khu đất dự kiến đầu tư", dateLabel: "Thứ Tư, 12 tháng 1, 2026", timeLabel: "14:00 - 16:00", location: "Khu công nghệ cao Đà Nẵng", owner: "Ban Quản lý Khu công nghệ cao", note: "Chuẩn bị xe điện nội khu và bản đồ hiện trạng hạ tầng cấp điện, cấp nước.", updatedAt: "10:05:00 12/1/2026", status: "upcoming" }, { id: "sch-intel-3", title: "Phiên tổng hợp kết quả và thống nhất đầu việc follow-up", dateLabel: "Thứ Năm, 13 tháng 1, 2026", timeLabel: "09:00 - 10:30", location: "Phòng họp IPA Đà Nẵng", owner: "IPA Đà Nẵng", note: "Chốt đầu mối phối hợp, danh sách hồ sơ cần bổ sung và lịch gửi tài liệu sau buổi làm việc.", updatedAt: "16:20:00 12/1/2026", status: "upcoming" }]) }),
  makeDelegation({ id: "DN-IPA-IN-2025-089", title: "Toyota Motor - Khảo sát nhà máy sản xuất xe điện", country: "Nhật Bản", badge: "JP", tags: ["Ô tô", "Công nghiệp"], dateRange: "10/12/2025 - 15/12/2025", members: 15, department: "Sở Công Thương", ownerInitials: "NA", status: "completed", primaryPartner: "Toyota Motor", scheduleItems: createScheduleItems([{ id: "sch-toyota-1", title: "Tổng kết chuyến công tác và thống nhất bước tiếp theo", dateLabel: "Thứ Ba, 17 tháng 12, 2025", timeLabel: "09:00 - 10:30", location: "Phòng họp IPA, Đà Nẵng", owner: "IPA Đà Nẵng", note: "Hoàn tất biên bản, danh sách đầu việc sau họp và đầu mối phối hợp hai bên.", updatedAt: "17:40:00 17/12/2025", status: "completed" }, { id: "sch-toyota-2", title: "Làm việc với Sở Công Thương về chuỗi cung ứng", dateLabel: "Thứ Hai, 16 tháng 12, 2025", timeLabel: "14:00 - 16:00", location: "Sở Công Thương, Đà Nẵng", owner: "Sở Công Thương", note: "Đã hoàn tất. Hồ sơ năng lực nhà cung ứng địa phương đã gửi cho phía đối tác.", updatedAt: "18:05:00 16/12/2025", status: "completed" }]) }),
  makeDelegation({ id: "DN-IPA-IN-2026-006", title: "LG Energy Solution - Làm việc về chuỗi cung ứng pin", country: "Hàn Quốc", badge: "KR", tags: ["Năng lượng", "Công nghiệp"], dateRange: "12/03/2026 - 14/03/2026", members: 9, department: "Sở Công Thương", ownerInitials: "HL", status: "pending", primaryPartner: "LG Energy Solution" }),
  makeDelegation({ id: "DN-IPA-IN-2026-007", title: "Airbus - Khảo sát hợp tác phát triển logistics hàng không", country: "Pháp", badge: "FR", tags: ["Hàng không", "Logistics"], dateRange: "18/03/2026 - 20/03/2026", members: 11, department: "Sở GTVT", ownerInitials: "QT", status: "approved", primaryPartner: "Airbus" }),
  makeDelegation({ id: "DN-IPA-IN-2026-008", title: "Hitachi - Làm việc về trung tâm dữ liệu và hạ tầng số", country: "Nhật Bản", badge: "JP", tags: ["Hạ tầng số", "Công nghệ"], dateRange: "22/03/2026 - 24/03/2026", members: 7, department: "Sở TT&TT", ownerInitials: "DN", status: "active", primaryPartner: "Hitachi" }),
  makeDelegation({ id: "DN-IPA-IN-2026-009", title: "NVIDIA - Khảo sát trung tâm AI và dữ liệu", country: "Hoa Kỳ", badge: "US", tags: ["Công nghệ", "Dữ liệu"], dateRange: "25/03/2026 - 26/03/2026", members: 5, department: "Sở TT&TT", ownerInitials: "QV", status: "cancelled", primaryPartner: "NVIDIA", scheduleItems: createScheduleItems([{ id: "sch-nv-1", title: "Phiên kickoff với nhóm kỹ thuật và quy hoạch hạ tầng", dateLabel: "Thứ Tư, 25 tháng 3, 2026", timeLabel: "09:00 - 10:00", location: "Trung tâm điều hành thông minh, Đà Nẵng", owner: "Sở TT&TT", note: "Buổi làm việc đã hủy theo đề nghị của đoàn do thay đổi lịch bay quốc tế.", updatedAt: "20:15:00 24/3/2026", status: "cancelled" }]) }),
];
