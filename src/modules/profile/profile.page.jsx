import React from "react";
import { Icon } from "../../shared/components/Icon";

const PROFILE_BY_ROLE = {
  staff: {
    email: "nguyenvana@gmail.com",
    position: "Chuyên viên Xúc tiến Đầu tư",
    department: "Sở KH&ĐT",
    loginMethod: "Tài khoản nội bộ",
    createdAt: "15:00 15/01/2024",
    updatedAt: "21:30 20/12/2024",
  },
  manager: {
    email: "nguyenminhhung@gmail.com",
    position: "Lãnh đạo phụ trách Xúc tiến Đầu tư",
    department: "Sở KH&ĐT",
    loginMethod: "Tài khoản nội bộ",
    createdAt: "15:00 15/01/2024",
    updatedAt: "21:30 20/12/2024",
  },
};

function ProfileReadonlyField({ label, value, isPassword = false }) {
  return (
    <label className="profile-form-field">
      <span>{label}</span>
      <div className={`profile-readonly-input${isPassword ? " profile-readonly-input--select" : ""}`}>
        <span>{value}</span>
        {isPassword ? <Icon name="chevron-down" className="profile-readonly-input__icon" /> : null}
      </div>
    </label>
  );
}

function ProfileCardTitle({ icon, children }) {
  return (
    <div className="profile-card__title">
      <Icon name={icon} className="profile-card__title-icon" />
      <h2>{children}</h2>
    </div>
  );
}

export function ProfilePage({ userName, userInitials, role = "staff", roleLabel = "Nhân viên", onBack }) {
  const profile = PROFILE_BY_ROLE[role] || PROFILE_BY_ROLE.staff;

  return (
    <main className="profile-page">
      <section className="profile-page__hero">
        <button className="profile-page__back" type="button" aria-label="Quay lại" onClick={onBack}>
          <Icon name="arrow-left" className="profile-page__back-icon" />
        </button>
        <div>
          <h1>Hồ sơ cá nhân</h1>
          <p>Quản lý thông tin tài khoản của bạn</p>
        </div>
      </section>

      <section className="profile-page__content">
        <div className="profile-page__main-column">
          <article className="profile-card profile-card--identity">
            <header className="profile-identity">
              <span className="profile-avatar profile-avatar--large">{userInitials}</span>
              <div className="profile-identity__copy">
                <h2>{userName}</h2>
                <p>{profile.email}</p>
              </div>
              <button className="profile-edit-button" type="button">Chỉnh sửa</button>
            </header>

            <div className="profile-form">
              <ProfileReadonlyField label="Họ và tên" value={userName} />
              <ProfileReadonlyField label="Email" value={profile.email} />
              <ProfileReadonlyField label="Mật khẩu" value="************" isPassword />
              <ProfileReadonlyField label="Chức danh / Vị trí công tác" value={profile.position} />
            </div>
          </article>

          <article className="profile-card profile-card--login">
            <ProfileCardTitle icon="shield">Thông tin đăng nhập</ProfileCardTitle>
            <div className="profile-login-method">
              <span>Phương thức đăng nhập</span>
              <strong>{profile.loginMethod}</strong>
            </div>
          </article>
        </div>

        <aside className="profile-page__side-column">
          <article className="profile-card profile-card--meta">
            <ProfileCardTitle icon="building-2">Đơn vị & Vai trò</ProfileCardTitle>
            <div className="profile-meta-list">
              <div className="profile-meta-item">
                <span>Đơn vị công tác</span>
                <strong>{profile.department}</strong>
              </div>
              <div className="profile-meta-item">
                <span>Vai trò trong hệ thống</span>
                <strong className="profile-badge profile-badge--role">
                  <Icon name="user-round" className="profile-badge__icon" />
                  {roleLabel}
                </strong>
              </div>
              <div className="profile-meta-item">
                <span>Trạng thái tài khoản</span>
                <strong className="profile-badge profile-badge--active">
                  <i />
                  Đang hoạt động
                </strong>
              </div>
            </div>
          </article>

          <article className="profile-card profile-card--system">
            <ProfileCardTitle icon="calendar">Thông tin hệ thống</ProfileCardTitle>
            <div className="profile-system-list">
              <div>
                <span>Ngày tạo tài khoản</span>
                <strong>{profile.createdAt}</strong>
              </div>
              <div>
                <span>Cập nhật gần nhất</span>
                <strong>{profile.updatedAt}</strong>
              </div>
            </div>
          </article>
        </aside>
      </section>
    </main>
  );
}
