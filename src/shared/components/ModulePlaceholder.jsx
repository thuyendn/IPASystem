import React from "react";

export function ModulePlaceholder({ title, folderName, description }) {
  return (
    <main className="module-placeholder">
      <div className="module-placeholder__badge">module/{folderName}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </main>
  );
}
