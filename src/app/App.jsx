import React, { useEffect, useMemo, useState } from "react";
import { moduleItems } from "./modules";
import { cloneInitialNotifications } from "./notification.data";
import { Header } from "../shared/components/Header";
import { Sidebar } from "../shared/components/Sidebar";
import { LoginPage } from "../modules/login/login.page";
import { DashboardPage } from "../modules/dashboard/dashboard.page";
import { ManagerPage } from "../modules/manager/manager.page";
import { DelegationPage } from "../modules/delegation/delegation.page";
import { INITIAL_DELEGATIONS } from "../modules/delegation/delegation.data";
import { SchedulePage } from "../modules/schedule/schedule.page";
import { MeetingNotePage } from "../modules/meeting-note/meeting-note.page";
import { ActionItemPage } from "../modules/action-item/action-item.page";
import { PartnerPage } from "../modules/partner/partner.page";
import { DocumentPage } from "../modules/document/document.page";
import { ProfilePage } from "../modules/profile/profile.page";

const AUTH_SESSION_KEY = "ipa-auth-session";
const DELEGATIONS_STORAGE_KEY = "ipa-delegations";
const NOTIFICATIONS_STORAGE_KEY = "ipa-notifications";

const DEMO_USERS = {
  staff: {
    username: "staff",
    password: "123",
    displayName: "Nguyễn Văn An",
    role: "staff",
    roleLabel: "Nhân viên",
  },
  manager: {
    username: "manager",
    password: "123",
    displayName: "Nguyễn Minh Hùng",
    role: "manager",
    roleLabel: "Lãnh đạo",
  },
};

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function readPersistedJson(storageKey, fallbackValue) {
  if (typeof window === "undefined") {
    return fallbackValue;
  }

  const persistedValue = window.localStorage.getItem(storageKey);
  if (!persistedValue) {
    return fallbackValue;
  }

  try {
    return JSON.parse(persistedValue);
  } catch (error) {
    window.localStorage.removeItem(storageKey);
    return fallbackValue;
  }
}

function normalizeAuthSession(session) {
  if (!session) {
    return null;
  }

  return {
    ...session,
    roleLabel: session.role === "manager" ? "Lãnh đạo" : "Nhân viên",
  };
}

function renderActivePage({
  activeModule,
  role,
  userName,
  delegations,
  onDelegationsChange,
  onCreateNotification,
  navigationRequest,
  onNavigationHandled,
}) {
  if (activeModule === "dashboard") {
    return role === "manager" ? <ManagerPage userName={userName} role={role} /> : <DashboardPage userName={userName} role={role} />;
  }

  if (activeModule === "delegation") {
    return (
      <DelegationPage
        userName={userName}
        role={role}
        delegations={delegations}
        onDelegationsChange={onDelegationsChange}
        onCreateNotification={onCreateNotification}
        navigationRequest={navigationRequest}
        onNavigationHandled={onNavigationHandled}
      />
    );
  }

  if (activeModule === "schedule") {
    return <SchedulePage userName={userName} role={role} />;
  }

  if (activeModule === "meeting-note") {
    return <MeetingNotePage userName={userName} role={role} />;
  }

  if (activeModule === "action-item") {
    return <ActionItemPage userName={userName} role={role} />;
  }

  if (activeModule === "partner") {
    return <PartnerPage userName={userName} role={role} />;
  }

  if (activeModule === "document") {
    return <DocumentPage userName={userName} role={role} />;
  }

  return <DashboardPage userName={userName} role={role} />;
}

export default function App() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [authSession, setAuthSession] = useState(() =>
    normalizeAuthSession(readPersistedJson(AUTH_SESSION_KEY, null))
  );
  const [delegations, setDelegations] = useState(() => readPersistedJson(DELEGATIONS_STORAGE_KEY, INITIAL_DELEGATIONS));
  const [notificationsByRole, setNotificationsByRole] = useState(() =>
    readPersistedJson(NOTIFICATIONS_STORAGE_KEY, cloneInitialNotifications())
  );
  const [navigationRequest, setNavigationRequest] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(DELEGATIONS_STORAGE_KEY, JSON.stringify(delegations));
    }
  }, [delegations]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notificationsByRole));
    }
  }, [notificationsByRole]);

  useEffect(() => {
    if (!authSession || typeof window === "undefined") {
      return;
    }

    const normalizedSession = normalizeAuthSession(authSession);
    if (normalizedSession.roleLabel !== authSession.roleLabel) {
      setAuthSession(normalizedSession);
      window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(normalizedSession));
    }
  }, [authSession]);

  const isAuthenticated = Boolean(authSession);
  const activeItem = moduleItems.find((item) => item.slug === activeModule) ?? moduleItems[0];
  const activeNotifications = useMemo(
    () => (authSession ? notificationsByRole[authSession.role] ?? [] : []),
    [authSession, notificationsByRole]
  );

  const handleLogin = ({ username, password, rememberMe }) => {
    const account = Object.values(DEMO_USERS).find(
      (item) => item.username === username && item.password === password
    );

    if (!account) {
      return {
        ok: false,
        message: "Sai tên đăng nhập hoặc mật khẩu. Dùng staff/123 hoặc manager/123.",
      };
    }

    const nextSession = normalizeAuthSession({
      username: account.username,
      displayName: account.displayName,
      role: account.role,
      roleLabel: account.roleLabel,
    });

    setAuthSession(nextSession);
    setActiveModule("dashboard");
    setNavigationRequest(null);
    setProfileOpen(false);

    if (typeof window !== "undefined") {
      if (rememberMe) {
        window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(nextSession));
      } else {
        window.localStorage.removeItem(AUTH_SESSION_KEY);
      }
    }

    return { ok: true };
  };

  const handleLogout = () => {
    setAuthSession(null);
    setActiveModule("dashboard");
    setNavigationRequest(null);
    setProfileOpen(false);

    if (typeof window !== "undefined") {
      window.localStorage.removeItem(AUTH_SESSION_KEY);
    }
  };

  const handleCreateNotification = (notification) => {
    setNotificationsByRole((current) => ({
      ...current,
      [notification.role]: [notification, ...(current[notification.role] ?? [])],
    }));
  };

  const handleNotificationClick = (notification) => {
    if (!authSession || !notification) {
      return;
    }

    setNotificationsByRole((current) => ({
      ...current,
      [authSession.role]: (current[authSession.role] ?? []).map((item) =>
        item.id === notification.id
          ? {
              ...item,
              unread: false,
            }
          : item
      ),
    }));

    if (notification.action?.module === "delegation" && notification.action.delegationId) {
      setProfileOpen(false);
      setActiveModule("delegation");
      setNavigationRequest({
        delegationId: notification.action.delegationId,
        view: notification.action.view || "detail",
        timestamp: Date.now(),
      });
    }
  };

  const handleMarkAllNotificationsRead = () => {
    if (!authSession) {
      return;
    }

    setNotificationsByRole((current) => ({
      ...current,
      [authSession.role]: (current[authSession.role] ?? []).map((item) => ({
        ...item,
        unread: false,
      })),
    }));
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Header
        title={profileOpen ? "Hồ sơ cá nhân" : activeItem.label}
        userName={authSession.displayName}
        userRoleLabel={authSession.roleLabel}
        userInitials={getInitials(authSession.displayName)}
        notifications={activeNotifications}
        onNotificationClick={handleNotificationClick}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        onProfileOpen={() => setProfileOpen(true)}
        onLogout={handleLogout}
      />
      {profileOpen ? (
        <ProfilePage
          userName={authSession.displayName}
          userInitials={getInitials(authSession.displayName)}
          role={authSession.role}
          roleLabel={authSession.roleLabel}
          onBack={() => setProfileOpen(false)}
        />
      ) : (
        <div className="app-layout">
          <Sidebar items={moduleItems} activeSlug={activeItem.slug} onChange={setActiveModule} />
          {renderActivePage({
            activeModule: activeItem.slug,
            role: authSession.role,
            userName: authSession.displayName,
            delegations,
            onDelegationsChange: setDelegations,
            onCreateNotification: handleCreateNotification,
            navigationRequest,
            onNavigationHandled: () => setNavigationRequest(null),
          })}
        </div>
      )}
    </div>
  );
}
