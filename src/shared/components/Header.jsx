import React, { useEffect, useRef, useState } from "react";
import { LogoMark } from "./LogoMark";
import { Icon } from "./Icon";

const LANGUAGES = [
  { code: "vn", emoji: "🇻🇳", label: "Tiếng Việt" },
  { code: "us", emoji: "🇺🇸", label: "English" },
];

export function Header({
  title,
  userName = "Nguyễn Văn An",
  userRoleLabel = "Nhân viên",
  userInitials = "NV",
  notifications = [],
  onNotificationClick,
  onMarkAllNotificationsRead,
  onProfileOpen,
  onLogout,
}) {
  const [language, setLanguage] = useState("vn");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationSettingsOpen, setNotificationSettingsOpen] = useState(false);
  const [notificationPreferences, setNotificationPreferences] = useState({
    inApp: true,
    email: false,
  });
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const languageMenuRef = useRef(null);
  const notificationMenuRef = useRef(null);
  const avatarMenuRef = useRef(null);
  const selectedLanguage = LANGUAGES.find((item) => item.code === language) || LANGUAGES[0];
  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (notificationMenuRef.current && !notificationMenuRef.current.contains(event.target)) {
        setNotificationOpen(false);
        setNotificationSettingsOpen(false);
      }
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
      }
    }

    if (menuOpen || notificationOpen || avatarMenuOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      return () => document.removeEventListener("mousedown", handleOutsideClick);
    }
  }, [menuOpen, notificationOpen, avatarMenuOpen]);

  const handleSelectLanguage = (code) => {
    setLanguage(code);
    setMenuOpen(false);
  };

  const handleNotificationClick = (notificationId) => {
    const clickedNotification = notifications.find((item) => item.id === notificationId);
    onNotificationClick?.(clickedNotification);
    setNotificationOpen(false);
    setNotificationSettingsOpen(false);
  };

  const handleMarkAllRead = () => {
    onMarkAllNotificationsRead?.();
  };

  const handleLogoutClick = () => {
    setAvatarMenuOpen(false);
    onLogout?.();
  };

  const handleProfileClick = () => {
    setAvatarMenuOpen(false);
    onProfileOpen?.();
  };

  const handleNotificationToggle = () => {
    setNotificationOpen((open) => {
      if (open) {
        setNotificationSettingsOpen(false);
      }
      return !open;
    });
  };

  const handleToggleNotificationPreference = (key) => {
    setNotificationPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <header className="topbar">
      <div className="topbar__title">
        <LogoMark />
        <span>{title}</span>
      </div>

      <div className="topbar__actions">
        <div className="notification-menu-wrapper" ref={notificationMenuRef}>
          <button
            className="icon-button"
            type="button"
            aria-label="Thông báo"
            aria-haspopup="dialog"
            aria-expanded={notificationOpen}
            onClick={handleNotificationToggle}
          >
            <Icon name="bell" />
            {unreadCount ? <span className="notif-dot" /> : null}
          </button>

          {notificationOpen ? (
            <div className={`notification-menu${notificationSettingsOpen ? " notification-menu--settings" : ""}`} role="dialog" aria-label={notificationSettingsOpen ? "Cấu hình thông báo" : "Thông báo"}>
              {notificationSettingsOpen ? (
                <>
                  <div className="notification-settings__header">
                    <button className="notification-settings__back" type="button" aria-label="Quay lại thông báo" onClick={() => setNotificationSettingsOpen(false)}>
                      <Icon name="arrow-left" />
                    </button>
                    <strong>Cấu hình thông báo</strong>
                  </div>

                  <div className="notification-settings__body">
                    <h3>Kênh nhận thông báo</h3>
                    <div className="notification-settings__option">
                      <div>
                        <strong>Thông báo trong ứng dụng</strong>
                        <span>Hiển thị thông báo trực tiếp trong hệ thống</span>
                      </div>
                      <button
                        className={`notification-settings__switch${notificationPreferences.inApp ? " notification-settings__switch--on" : ""}`}
                        type="button"
                        aria-pressed={notificationPreferences.inApp}
                        onClick={() => handleToggleNotificationPreference("inApp")}
                      >
                        <span />
                      </button>
                    </div>

                    <div className="notification-settings__option">
                      <div>
                        <strong>Gửi qua Email</strong>
                        <span>Email chỉ gửi cho các thông báo quan trọng</span>
                      </div>
                      <button
                        className={`notification-settings__switch${notificationPreferences.email ? " notification-settings__switch--on" : ""}`}
                        type="button"
                        aria-pressed={notificationPreferences.email}
                        onClick={() => handleToggleNotificationPreference("email")}
                      >
                        <span />
                      </button>
                    </div>
                  </div>

                  <div className="notification-settings__footer">
                    <button className="notification-settings__button notification-settings__button--secondary" type="button" onClick={() => setNotificationSettingsOpen(false)}>Hủy</button>
                    <button className="notification-settings__button notification-settings__button--primary" type="button" onClick={() => setNotificationSettingsOpen(false)}>Lưu cấu hình</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="notification-menu__header">
                    <strong>Thông báo</strong>
                    <button className="notification-menu__mark-read" type="button" onClick={handleMarkAllRead}>
                      Đánh dấu tất cả đã đọc
                    </button>
                  </div>

                  <div className="notification-menu__list">
                    {notifications.map((item) => (
                      <button
                        key={item.id}
                        className={`notification-item${item.unread ? " notification-item--unread" : ""}`}
                        type="button"
                        onClick={() => handleNotificationClick(item.id)}
                      >
                        <span className={`notification-item__icon notification-item__icon--${item.tone}`}>
                          <Icon name={item.icon} />
                        </span>
                        <span className="notification-item__content">
                          <span className={`notification-item__title${item.unread ? " notification-item__title--strong" : ""}`}>
                            {item.title}
                          </span>
                          <span className="notification-item__message">{item.message}</span>
                          <span className="notification-item__time">{item.time}</span>
                        </span>
                        {item.unread ? <span className="notification-item__dot" /> : null}
                      </button>
                    ))}
                  </div>

                  <button className="notification-menu__footer" type="button" onClick={() => setNotificationSettingsOpen(true)}>
                    <Icon name="alert" />
                    <span>Cấu hình thông báo</span>
                  </button>
                </>
              )}
            </div>
          ) : null}
        </div>

        <div className="language-switch-wrapper" ref={languageMenuRef}>
          <button
            className="language-switch"
            type="button"
            aria-label={`Chọn ngôn ngữ: ${selectedLanguage.label}`}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="flag-dot">{selectedLanguage.emoji}</span>
            <Icon name="chevron-down" />
          </button>

          {menuOpen ? (
            <div className="language-switch-menu" role="menu">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  className={`language-switch-option${item.code === language ? " language-switch-option--active" : ""}`}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelectLanguage(item.code)}
                >
                  <span className="flag-dot">{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="avatar-menu-wrapper" ref={avatarMenuRef}>
          <button
            className="avatar-button"
            type="button"
            aria-haspopup="menu"
            aria-expanded={avatarMenuOpen}
            onClick={() => setAvatarMenuOpen((open) => !open)}
          >
            {userInitials}
          </button>

          {avatarMenuOpen ? (
            <div className="avatar-menu" role="menu">
              <div className="avatar-menu__identity">
                <strong>{userName}</strong>
                <span>{userRoleLabel}</span>
              </div>
              <button className="avatar-menu-item" type="button" role="menuitem" onClick={handleProfileClick}>
                <Icon name="user-round" />
                <span>Hồ sơ cá nhân</span>
              </button>
              <button
                className="avatar-menu-item avatar-menu-item--danger"
                type="button"
                role="menuitem"
                onClick={handleLogoutClick}
              >
                <Icon name="login" />
                <span>Đăng xuất</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
