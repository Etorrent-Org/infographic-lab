import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { VisualAuditPage } from "./VisualAuditPage";
import "./styles.css";
import "./retouch-history.css";
import "./block-manager.css";
import "./global-editor.css";
import "./project-export.css";
import "./studio-controls.css";
import "./v1.css";
import "./augmented.css";
import "./ui-audit.css";
import "./ui-audit-actions.css";
import "./ui-audit-dark-preview.css";
import "./ui-audit-export-bar.css";
import "./ui-audit-selection.css";
import "./ui-audit-files.css";
import "./ui-audit-mobile.css";
import "./ui-audit-colors.css";
import "./ui-audit-labels";
import "./ui-audit-active-tab";
import "./ui-audit-focus.css";
import "./ui-audit-scroll.css";
import "./ui-audit-sticky-tabs.css";
import "./ui-audit-contrast.css";
import "./ui-audit-brand-separation.css";
import "./ui-audit-global-theme.css";
import "./ui-audit-dark-primary-actions.css";
import "./ui-audit-view-icons.css";
import "./ui-audit-placeholders.css";
import "./ui-audit-navigation-a11y";
import "./ui-audit-modal-isolation";
import "./ui-audit-final-pass.css";
import "./ui-audit-polish.css";

import "./vendor/et-design-system/styles.css";

import "./et-studio.css";



import "./vendor/et-design-system/zen-glass.css";
import "./zen-studio.css";

const auditMode = new URLSearchParams(window.location.search).get("visual-audit") === "1";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {auditMode ? <VisualAuditPage /> : <App />}
  </React.StrictMode>,
);
