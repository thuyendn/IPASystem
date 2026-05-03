export const dashboardStats = [
  {
    label: "Đoàn tôi phụ trách",
    value: "10",
    icon: "users",
    tone: "blue",
  },
  {
    label: "Đoàn cần cập nhật",
    value: "4",
    icon: "alert",
    tone: "orange",
  },
  {
    label: "Đầu việc của tôi",
    value: "2",
    extra: "(1 quá hạn)",
    icon: "check",
    tone: "green",
  },
  {
    label: "Thông báo mới",
    value: "3",
    icon: "bell",
    tone: "violet",
  },
];

export const dashboardTasks = [
  {
    title: "Gửi biên bản họp cho đối tác Samsung",
    project: "Samsung Electronics - Mở rộng nhà máy",
    deadline: "19/01/2026 23:00",
    priority: "Cao",
    overdue: true,
  },
  {
    title: "Hoàn thiện lịch trình chi tiết cho ngày 15-16/02",
    project: "Tập đoàn ABC - Khảo sát đầu tư KCN",
    deadline: "23/01/2026 00:00",
    priority: "Cao",
    overdue: false,
  },
];

export const dashboardDelegations = [
  {
    title: "Tập đoàn ABC - Khảo sát đầu tư KCN",
    status: "Bản nháp",
    dateRange: "15/02/2026 - 18/02/2026",
    people: "12 người",
  },
  {
    title: "Samsung Electronics - Mở rộng nhà máy sản xuất",
    status: "Chờ duyệt",
    dateRange: "20/02/2026 - 22/02/2026",
    people: "8 người",
    overdue: true,
  },
];
