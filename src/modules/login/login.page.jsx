import React, { useMemo, useState } from "react";
import { LogoMark } from "../../shared/components/LogoMark";
import { Icon } from "../../shared/components/Icon";
import loginHeroImage from "../../assets/anhbia.png";

function LoginForm({ onLogin, onForgotPassword }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isDisabled = useMemo(
    () => !username.trim() || !password.trim(),
    [username, password]
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isDisabled) {
      setError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");
      return;
    }

    const result = onLogin({
      username: username.trim(),
      password: password.trim(),
      rememberMe,
    });

    if (result?.ok) {
      setError("");
      return;
    }

    setError(result?.message || "Đăng nhập thất bại.");
  };

  return (
    <>
      <div className="login-card__heading">
        <h1>Đăng nhập</h1>
        <p>Sử dụng tài khoản nội bộ để truy cập hệ thống.</p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Tên đăng nhập</span>
          <input
            type="text"
            placeholder="Nhập tên đăng nhập"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>

        <label className="form-field">
          <span>Mật khẩu</span>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button
              className="password-toggle"
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            >
              <Icon name="eye" />
            </button>
          </div>
        </label>

        <div className="login-form__meta">
          <label className="remember-field">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span>Ghi nhớ đăng nhập</span>
          </label>

          <button className="link-button" type="button" onClick={onForgotPassword}>
            Quên mật khẩu?
          </button>
        </div>

        <button className="submit-button" type="submit" disabled={isDisabled}>
          <Icon name="login" />
          <span>Đăng nhập</span>
        </button>

        {error ? (
          <p className="form-error">{error}</p>
        ) : (
          <div className="form-error-placeholder" />
        )}

        <div className="login-divider">
          <span>Hoặc</span>
        </div>

        <button className="identity-button" type="button">
          <span className="identity-button__crest">VN</span>
          <span>Đăng nhập bằng tài khoản Định danh điện tử</span>
        </button>

        <div className="login-demo-accounts">
          <p>Tài khoản mẫu</p>
          <div className="login-demo-accounts__list">
            <span>staff / 123</span>
            <span>manager / 123</span>
          </div>
        </div>
      </form>

      <div className="login-card__footer">
        <p>Nếu bạn chưa có tài khoản, vui lòng liên hệ Quản trị hệ thống.</p>
        <button className="link-button" type="button">
          Hướng dẫn đăng nhập
        </button>
      </div>
    </>
  );
}

function ForgotPasswordForm({ onBackToLogin }) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isDisabled = !username.trim();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isDisabled) {
      setError("Vui lòng nhập tên đăng nhập.");
      return;
    }

    setError("");
    setIsSubmitted(true);
  };

  return (
    <>
      <div className="login-card__heading">
        <h1>Quên mật khẩu</h1>
        <p>Nhập tên đăng nhập để nhận hướng dẫn đặt lại mật khẩu.</p>
      </div>

      <form className="login-form login-form--compact" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Tên đăng nhập</span>
          <div className="input-with-icon">
            <Icon name="mail" />
            <input
              type="text"
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) {
                  setError("");
                }
              }}
            />
          </div>
        </label>

        <button className="submit-button" type="submit" disabled={isDisabled}>
          <span>Gửi yêu cầu</span>
        </button>

        {error ? (
          <p className="form-error">{error}</p>
        ) : isSubmitted ? (
          <p className="form-success">
            Yêu cầu đã được ghi nhận. Vui lòng kiểm tra email hướng dẫn đặt lại mật khẩu.
          </p>
        ) : (
          <div className="form-error-placeholder" />
        )}
      </form>

      <button className="back-link" type="button" onClick={onBackToLogin}>
        <Icon name="arrow-left" />
        <span>Quay lại đăng nhập</span>
      </button>

      <div className="login-card__footer login-card__footer--forgot">
        <p>
          Nếu không nhận được email sau vài phút, vui lòng kiểm tra hộp thư rác
          hoặc
        </p>
        <button className="link-button" type="button">
          Liên hệ Quản trị viên hệ thống
        </button>
      </div>
    </>
  );
}

export function LoginPage({ onLogin }) {
  const [view, setView] = useState("login");

  return (
    <div className="login-page">
      <section
        className="login-page__hero"
        style={{
          backgroundImage: `linear-gradient(rgba(17, 24, 39, 0.08), rgba(17, 24, 39, 0.08)), url(${loginHeroImage})`,
        }}
      />

      <section className="login-page__panel">
        <div
          className={`login-card ${
            view === "forgot-password" ? "login-card--forgot-password" : ""
          }`}
        >
          <div className="login-card__logo">
            <LogoMark />
          </div>

          {view === "login" ? (
            <LoginForm
              onLogin={onLogin}
              onForgotPassword={() => setView("forgot-password")}
            />
          ) : (
            <ForgotPasswordForm onBackToLogin={() => setView("login")} />
          )}
        </div>
      </section>
    </div>
  );
}
