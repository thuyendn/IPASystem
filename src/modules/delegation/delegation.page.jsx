import React, { useEffect, useMemo, useState } from "react";
import { CreateDelegationView } from "./delegation-create.view";
import {
  createDefaultForm,
  createFormFromDelegation,
  applyEffectiveDelegationStatus,
  deriveBadge,
  deriveCountry,
  formatDateRange,
  inferTags,
  INITIAL_DELEGATIONS,
} from "./delegation.data";
import { DelegationDetailView, ManagerReviewSheet } from "./delegation-detail.view";
import { DelegationListView } from "./delegation-list.view";

function toInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function toParticipantEmail(name) {
  return `${name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")}@gov.vn`;
}

function createRoleNotification(role, title, message, icon, tone, delegationId, view) {
  return {
    id: `${role}-${delegationId}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    role,
    title,
    message,
    time: "Vừa xong",
    icon,
    tone,
    unread: true,
    action:
      delegationId && view
        ? {
            module: "delegation",
            delegationId,
            view,
          }
        : undefined,
  };
}

export function DelegationPage({
  userName = "Nguyễn Văn An",
  role = "staff",
  delegations = INITIAL_DELEGATIONS,
  onDelegationsChange,
  onCreateNotification,
  navigationRequest,
  onNavigationHandled,
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pageSize, setPageSize] = useState(6);
  const [page, setPage] = useState(1);
  const [view, setView] = useState({ mode: "list", delegationId: null });
  const [form, setForm] = useState(createDefaultForm());
  const [hasChanges, setHasChanges] = useState(false);

  const displayDelegations = useMemo(
    () => delegations.map((delegation) => applyEffectiveDelegationStatus(delegation)),
    [delegations]
  );

  const filteredDelegations = useMemo(() => {
    return displayDelegations.filter((delegation) => {
      const matchesFilter = statusFilter === "all" || delegation.status === statusFilter;
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery =
        !normalizedQuery ||
        delegation.title.toLowerCase().includes(normalizedQuery) ||
        delegation.id.toLowerCase().includes(normalizedQuery) ||
        delegation.country.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [displayDelegations, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDelegations.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleDelegations = filteredDelegations.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const selectedDelegation =
    displayDelegations.find((item) => item.id === view.delegationId) || displayDelegations[0];

  const updateDelegations = (updater) => {
    if (typeof updater === "function") {
      onDelegationsChange?.(updater);
      return;
    }

    onDelegationsChange?.(() => updater);
  };

  const handleOpenCreate = () => {
    setForm(createDefaultForm());
    setHasChanges(false);
    setView({ mode: "create", delegationId: null });
  };

  const handleOpenEdit = (delegationId) => {
    const delegation = delegations.find((item) => item.id === delegationId);
    if (!delegation) return;

    setForm(createFormFromDelegation(delegation));
    setHasChanges(false);
    setView({ mode: "edit", delegationId });
  };

  const handleOpenDetail = (delegationId) => {
    setView({ mode: "detail", delegationId });
  };

  const handleOpenReview = (delegationId) => {
    setView({ mode: "review", delegationId });
  };

  const handleOpenDelegation = (delegationId) => {
    const delegation = displayDelegations.find((item) => item.id === delegationId);
    if (!delegation) return;

    if (role === "manager" && delegation.status === "pending") {
      handleOpenReview(delegationId);
      return;
    }

    if (role === "manager") {
      handleOpenEdit(delegationId);
      return;
    }

    if (delegation.status === "draft" || delegation.status === "revision") {
      handleOpenEdit(delegationId);
      return;
    }

    handleOpenDetail(delegationId);
  };

  useEffect(() => {
    if (!navigationRequest?.delegationId) {
      return;
    }

    const targetDelegation = displayDelegations.find((item) => item.id === navigationRequest.delegationId);
    if (!targetDelegation) {
      onNavigationHandled?.();
      return;
    }

    setQuery("");
    setStatusFilter("all");
    setPage(1);

    if (navigationRequest.view === "review") {
      handleOpenReview(targetDelegation.id);
    } else if (navigationRequest.view === "edit") {
      handleOpenEdit(targetDelegation.id);
    } else if (navigationRequest.view === "detail") {
      handleOpenDetail(targetDelegation.id);
    } else {
      handleOpenDelegation(targetDelegation.id);
    }

    onNavigationHandled?.();
  }, [navigationRequest?.timestamp, displayDelegations]);

  const handleBackToList = () => {
    setView({ mode: "list", delegationId: null });
  };

  const handleFormChange = (field, value) => {
    setHasChanges(true);
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleRegenerateCode = () => {
    const suffix = String(Math.floor(100 + Math.random() * 900));
    setHasChanges(true);
    setForm((current) => ({ ...current, id: `DN-IPA-IN-2026-${suffix}` }));
  };

  const updateDelegationStatus = (delegationId, status) => {
    const currentDelegation = delegations.find((item) => item.id === delegationId);
    if (!currentDelegation) {
      return;
    }

    updateDelegations((current) =>
      current.map((item) =>
        item.id === delegationId
          ? {
              ...item,
              status,
              approvedAt: status === "approved" ? "15:00 - 28/04/2026" : item.approvedAt,
              submittedAt: status === "revision" ? "Đã phản hồi chỉnh sửa - 28/04/2026" : item.submittedAt,
            }
          : item
      )
    );

    if (status === "approved") {
      onCreateNotification?.(
        createRoleNotification(
          "staff",
          "Đoàn đã được phê duyệt",
          `Đoàn ${delegationId} đã được phê duyệt`,
          "users",
          "amber",
          delegationId,
          "detail"
        )
      );
    }

    if (status === "revision") {
      onCreateNotification?.(
        createRoleNotification(
          "staff",
          "Yêu cầu chỉnh sửa",
          `Đoàn ${delegationId} cần chỉnh sửa theo phản hồi của quản lý`,
          "note",
          "amber",
          delegationId,
          "edit"
        )
      );
    }

    if (status === "cancelled") {
      onCreateNotification?.(
        createRoleNotification(
          "staff",
          "Đoàn đã bị hủy",
          `Đoàn ${delegationId} đã bị quản lý hủy`,
          "alert",
          "slate",
          delegationId,
          "detail"
        )
      );
    }

    if (currentDelegation.status === "pending" && status !== "pending" && view.mode === "review") {
      handleBackToList();
    }
  };

  const persistForm = (status) => {
    const primaryPartner = form.partners[0] || form.title || "Đối tác quốc tế";
    const country = deriveCountry(primaryPartner);
    const existingDelegation = delegations.find((item) => item.id === view.delegationId);
    const participantMembers = form.participants.map((name) => ({
      name,
      email: toParticipantEmail(name),
    }));
    const partners = form.partners.map((name) => ({
      name,
      country: deriveCountry(name),
      countryBadge: deriveBadge(deriveCountry(name)),
      sector: inferTags(form.summary).join(" - "),
    }));

    const nextDelegation = {
      ...existingDelegation,
      id: form.id,
      title: form.title || "Đoàn chưa đặt tên",
      country,
      badge: deriveBadge(country),
      tags: inferTags(form.summary),
      dateRange: formatDateRange(form.startDate, form.endDate),
      members: form.participants.length,
      department: form.units[0] || "Chưa xác định",
      ownerInitials: existingDelegation?.ownerInitials || toInitials(userName),
      ownerName: existingDelegation?.ownerName || userName,
      status,
      type: "Doanh nghiệp",
      primaryPartner,
      summary: form.summary || "Chưa cập nhật nội dung chính.",
      organization: form.units[0] || "Chưa xác định",
      createdBy: existingDelegation?.createdBy || userName,
      approvedBy: existingDelegation?.approvedBy || "Nguyễn Minh Hùng",
      createdAt: existingDelegation?.createdAt || "09:00 - 22/03/2026",
      submittedAt: status === "pending" ? "09:10 - 22/03/2026" : "Chưa gửi phê duyệt",
      approvedAt: status === "approved" ? "15:00 - 22/03/2026" : "Chưa phê duyệt",
      participatingUnits: form.units,
      partners,
      participantMembers,
      startDate: form.startDate,
      endDate: form.endDate,
    };

    updateDelegations((current) => [
      nextDelegation,
      ...current.filter((item) => item.id !== nextDelegation.id),
    ]);

    if (status === "pending") {
      onCreateNotification?.(
        createRoleNotification(
          "manager",
          "Yêu cầu phê duyệt",
          `Đoàn ${nextDelegation.id} đang chờ phê duyệt`,
          "users",
          "amber",
          nextDelegation.id,
          "review"
        )
      );
    }

    setHasChanges(false);
    setView({ mode: "list", delegationId: null });
  };

  const handleSaveEdit = () => {
    const currentStatus = selectedDelegation?.sourceStatus || selectedDelegation?.status || "draft";
    persistForm(role === "manager" ? currentStatus : currentStatus);
  };

  if (view.mode === "create" || view.mode === "edit") {
    return (
      <CreateDelegationView
        mode={view.mode}
        role={role}
        status={selectedDelegation?.status}
        form={form}
        hasChanges={hasChanges}
        onBack={handleBackToList}
        onChange={handleFormChange}
        onRegenerateCode={handleRegenerateCode}
        onSaveDraft={() => persistForm("draft")}
        onSubmit={() => (view.mode === "edit" && role === "manager" ? handleSaveEdit() : persistForm("pending"))}
      />
    );
  }

  if (view.mode === "detail" && selectedDelegation) {
    return (
      <DelegationDetailView
        delegation={selectedDelegation}
        allDelegations={delegations}
        role={role}
        onBack={handleBackToList}
        onEditDelegation={() => handleOpenEdit(selectedDelegation.id)}
        onApprove={() => updateDelegationStatus(selectedDelegation.id, "approved")}
        onRequestRevision={() => updateDelegationStatus(selectedDelegation.id, "revision")}
        onCancelDelegation={() => updateDelegationStatus(selectedDelegation.id, "cancelled")}
      />
    );
  }

  return (
    <>
      <DelegationListView
        role={role}
        query={query}
        statusFilter={statusFilter}
        pageSize={pageSize}
        currentPage={currentPage}
        totalPages={totalPages}
        filteredCount={filteredDelegations.length}
        visibleDelegations={visibleDelegations}
        onQueryChange={(event) => {
          setPage(1);
          setQuery(event.target.value);
        }}
        onFilterChange={(event) => {
          setPage(1);
          setStatusFilter(event.target.value);
        }}
        onPageSizeChange={(event) => {
          setPage(1);
          setPageSize(Number(event.target.value));
        }}
        onOpenCreate={handleOpenCreate}
        onOpenDetail={handleOpenDelegation}
        onPageChange={setPage}
      />

      {view.mode === "review" && selectedDelegation ? (
        <ManagerReviewSheet
          delegation={selectedDelegation}
          onBack={handleBackToList}
          onApprove={() => updateDelegationStatus(selectedDelegation.id, "approved")}
          onRequestRevision={() => updateDelegationStatus(selectedDelegation.id, "revision")}
          onCancelDelegation={() => updateDelegationStatus(selectedDelegation.id, "cancelled")}
        />
      ) : null}
    </>
  );
}
