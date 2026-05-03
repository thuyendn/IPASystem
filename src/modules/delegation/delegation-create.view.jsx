import React from "react";
import { Icon } from "../../shared/components/Icon";
import { PARTICIPANT_OPTIONS, PARTNER_OPTIONS, STATUS_META, UNIT_OPTIONS } from "./delegation.data";

function Chip({ label, onRemove }) {
  return (
    <span className="delegation-editor-chip">
      <span>{label}</span>
      <button type="button" onClick={onRemove} aria-label={`Xóa ${label}`}>
        x
      </button>
    </span>
  );
}

function MultiSelectField({ label, required = false, values, options, placeholder, onAdd, onRemove }) {
  const availableOptions = options.filter((option) => !values.includes(option));

  return (
    <label className="delegation-editor-field delegation-editor-field--full">
      <span>
        {label} {required ? <strong>*</strong> : null}
      </span>
      <div className="delegation-editor-multiselect">
        <div className="delegation-editor-multiselect__chips">
          {values.length ? values.map((value) => <Chip key={value} label={value} onRemove={() => onRemove(value)} />) : <span className="delegation-editor-multiselect__placeholder">{placeholder}</span>}
        </div>
        <div className="delegation-editor-multiselect__select-wrap">
          <select
            value=""
            onChange={(event) => {
              if (event.target.value) {
                onAdd(event.target.value);
              }
            }}
          >
            <option value="">{availableOptions.length ? "Chọn thêm" : "Đã chọn đủ"}</option>
            {availableOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Icon name="chevron-down" className="delegation-editor-inline-icon" />
        </div>
      </div>
    </label>
  );
}

function ActionButtons({ isManagerEdit = false, onSaveDraft, onSubmit, onBack }) {
  return (
    <div className="delegation-editor-actions">
      {isManagerEdit ? (
        <button className="delegation-editor-button delegation-editor-button--primary" type="button" onClick={onSubmit}>
          <Icon name="save" className="delegation-editor-action-icon" />
          <span>Lưu</span>
        </button>
      ) : (
        <>
          <button className="delegation-editor-button delegation-editor-button--ghost" type="button" onClick={onSaveDraft}>
            <Icon name="save" className="delegation-editor-action-icon" />
            <span>Lưu nháp</span>
          </button>
          <button className="delegation-editor-button delegation-editor-button--primary" type="button" onClick={onSubmit}>
            <Icon name="send" className="delegation-editor-action-icon" />
            <span>Gửi duyệt</span>
          </button>
        </>
      )}
      <button className="delegation-editor-button delegation-editor-button--danger" type="button" onClick={onBack}>
        Hủy
      </button>
    </div>
  );
}

export function CreateDelegationView({ mode, role = "staff", status, form, hasChanges, onBack, onChange, onRegenerateCode, onSaveDraft, onSubmit }) {
  const statusMeta = status ? STATUS_META[status] : null;
  const isEdit = mode === "edit";
  const isManagerEdit = role === "manager" && isEdit;

  const addValue = (field, value) => onChange(field, [...form[field], value]);
  const removeValue = (field, value) => onChange(field, form[field].filter((item) => item !== value));

  return (
    <main className="delegation-editor-page">
      <section className="delegation-editor-header">
        <button className="delegation-back-button" type="button" onClick={onBack}>
          <Icon name="arrow-left" className="delegation-back-button__icon" />
          <span>Quay lại</span>
        </button>

        <div className="delegation-editor-header__body">
          <div className="delegation-editor-header__copy">
            <div className="delegation-editor-header__title-row">
              <h1>{isEdit ? "Chỉnh sửa đoàn" : "Tạo đoàn đến"}</h1>
              {isEdit && statusMeta ? <span className={`delegation-status ${statusMeta.className}`}>{statusMeta.label}</span> : null}
            </div>
            <p>{`Tự động lưu nháp mỗi 30s khi có thay đổi • ${hasChanges ? "Đã có thay đổi chưa lưu" : "Chưa có thay đổi"}`}</p>
          </div>

          <ActionButtons isManagerEdit={isManagerEdit} onSaveDraft={onSaveDraft} onSubmit={onSubmit} onBack={onBack} />
        </div>
      </section>

      <section className="delegation-editor-content">
        <div className="delegation-editor-card">
          <div className="delegation-editor-card__header">
            <h2>Thông tin chung</h2>
            <span className="delegation-editor-required">Bắt buộc</span>
          </div>

          <div className="delegation-editor-grid">
            <label className="delegation-editor-field delegation-editor-field--full">
              <span>
                Mã đoàn <strong>*</strong>
              </span>
              <div className="delegation-editor-input delegation-editor-input--readonly">
                <input value={form.id} readOnly />
                <button type="button" aria-label="Tạo lại mã đoàn" onClick={onRegenerateCode}>
                  <Icon name="refresh-cw" className="delegation-editor-inline-icon" />
                </button>
              </div>
              <small>Mã tự động, có thể tạo lại nếu cần</small>
            </label>

            <label className="delegation-editor-field delegation-editor-field--full">
              <span>
                Tên đoàn <strong>*</strong>
              </span>
              <div className="delegation-editor-input">
                <input value={form.title} onChange={(event) => onChange("title", event.target.value)} placeholder="Nhập tên đoàn" />
                <Icon name="chevron-down" className="delegation-editor-inline-icon delegation-editor-inline-icon--muted" />
              </div>
            </label>

            <MultiSelectField
              label="Đơn vị tham gia"
              values={form.units}
              options={UNIT_OPTIONS}
              placeholder="Chọn đơn vị tham gia"
              onAdd={(value) => addValue("units", value)}
              onRemove={(value) => removeValue("units", value)}
            />

            <div className="delegation-editor-grid delegation-editor-grid--split">
              <MultiSelectField
                label="Đối tác"
                required
                values={form.partners}
                options={PARTNER_OPTIONS}
                placeholder="Chọn đối tác tham gia"
                onAdd={(value) => addValue("partners", value)}
                onRemove={(value) => removeValue("partners", value)}
              />
              <MultiSelectField
                label="Thành viên tham gia"
                required
                values={form.participants}
                options={PARTICIPANT_OPTIONS}
                placeholder="Chọn thành viên tham gia"
                onAdd={(value) => addValue("participants", value)}
                onRemove={(value) => removeValue("participants", value)}
              />
            </div>

            <label className="delegation-editor-field">
              <span>
                Ngày bắt đầu <strong>*</strong>
              </span>
              <div className="delegation-editor-input">
                <input type="date" value={form.startDate} onChange={(event) => onChange("startDate", event.target.value)} />
                <Icon name="calendar" className="delegation-editor-inline-icon" />
              </div>
            </label>

            <label className="delegation-editor-field">
              <span>
                Ngày kết thúc <strong>*</strong>
              </span>
              <div className="delegation-editor-input">
                <input type="date" value={form.endDate} onChange={(event) => onChange("endDate", event.target.value)} />
                <Icon name="calendar" className="delegation-editor-inline-icon" />
              </div>
            </label>

            <label className="delegation-editor-field delegation-editor-field--full">
              <span>Nội dung chính</span>
              <div className="delegation-editor-textarea">
                <textarea
                  rows="4"
                  value={form.summary}
                  onChange={(event) => onChange("summary", event.target.value)}
                  placeholder="Mô tả mục tiêu chuyến thăm, nội dung làm việc và đầu ra mong muốn..."
                />
              </div>
            </label>
          </div>
        </div>

        <div className="delegation-editor-note">
          <Icon name="alert-circle" className="delegation-editor-note__icon" />
          <div>
            <strong>Lưu ý:</strong>
            <p>Bạn có thể lưu nháp để tiếp tục sau, hoặc bấm Lưu để hoàn tất. Sau khi lưu, bạn có thể gửi duyệt từ màn hình chi tiết.</p>
          </div>
        </div>

        <ActionButtons isManagerEdit={isManagerEdit} onSaveDraft={onSaveDraft} onSubmit={onSubmit} onBack={onBack} />
      </section>
    </main>
  );
}
