"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import "./profile.css";

type ProfileDetails = {
  fullName: string;
  email: string;
  username: string;
  role: string;
  timezone: string;
};

type NotificationKey = "weekly" | "activity" | "product" | "security";
type PasswordField = "current" | "new" | "confirm";
type DestructiveAction = "deactivate" | "delete" | "logout";

const initialProfile: ProfileDetails = {
  fullName: "Olivia Rhye",
  email: "olivia@acme.co",
  username: "olivia-rhye",
  role: "Product designer at Acme",
  timezone: "Pacific Time (US & Canada)",
};

const navigation = [
  { label: "Overview", icon: "grid", href: "/overview" },
  { label: "Links", icon: "link", href: "/links" },
  { label: "Analytics", icon: "chart", href: "/analytics" },
  { label: "QR Codes", icon: "qr", href: "/qr-codes" },
  { label: "Profile", icon: "user", href: "/profile" },
] as const;

const notificationOptions: {
  key: NotificationKey;
  title: string;
  description: string;
}[] = [
  {
    key: "weekly",
    title: "Weekly performance reports",
    description: "A roundup of how your links performed this week.",
  },
  {
    key: "activity",
    title: "Link activity",
    description: "Get notified when your links reach a milestone.",
  },
  {
    key: "product",
    title: "Product announcements",
    description: "News about features, improvements, and tips.",
  },
  {
    key: "security",
    title: "Security alerts",
    description: "Important updates about your account and sign-ins.",
  },
];

const actionCopy: Record<
  DestructiveAction,
  { title: string; description: string; confirm: string }
> = {
  deactivate: {
    title: "Deactivate your account?",
    description:
      "Your profile and links will be unavailable while your account is deactivated. You can reactivate it by contacting support.",
    confirm: "Deactivate account",
  },
  delete: {
    title: "Delete your account?",
    description:
      "This action cannot be undone. Your links, analytics, and account data will be permanently removed.",
    confirm: "Delete account",
  },
  logout: {
    title: "Log out of Sniply?",
    description: "You can sign in again at any time.",
    confirm: "Log out",
  },
};

function Icon({
  name,
  className = "size-5",
}: {
  name: string;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    link: (
      <>
        <path d="M10 13.5a5 5 0 0 0 7.07 0l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" />
        <path d="M14 10.5a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 19.57l1.15-1.15" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-5 5" />
      </>
    ),
    qr: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M17 20h4M20 17v4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
    arrow: (
      <>
        <path d="M7 17 17 7M7 7h10v10" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    eye: (
      <>
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 3.1-.5" />
      </>
    ),
    close: <path d="m18 6-12 12M6 6l12 12" />,
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  disabled,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="field-label" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="field-input"
      />
    </label>
  );
}

function Switch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`switch ${checked ? "switch-on" : ""}`}
    >
      <span className="switch-thumb" />
    </button>
  );
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [visiblePasswords, setVisiblePasswords] = useState<
    Record<PasswordField, boolean>
  >({ current: false, new: false, confirm: false });
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [notifications, setNotifications] = useState<
    Record<NotificationKey, boolean>
  >({ weekly: true, activity: true, product: false, security: true });
  const [dialogAction, setDialogAction] = useState<DestructiveAction | null>(
    null,
  );
  const [actionMessage, setActionMessage] = useState("");

  const passwordStrength = [
    passwords.new.length >= 8,
    /[A-Z]/.test(passwords.new) && /[a-z]/.test(passwords.new),
    /\d/.test(passwords.new),
    /[^A-Za-z0-9]/.test(passwords.new),
  ].filter(Boolean).length;

  function startEditing() {
    setDraft(profile);
    setIsEditing(true);
    setProfileMessage("");
    setProfileError("");
  }

  function cancelEditing() {
    setDraft(profile);
    setIsEditing(false);
    setProfileMessage("");
    setProfileError("");
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileMessage("");
    setProfileError("");

    if (!event.currentTarget.reportValidity()) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) {
      setProfileError("Enter a valid email address.");
      return;
    }

    setProfile({
      ...draft,
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      username: draft.username.trim(),
      role: draft.role.trim(),
      timezone: draft.timezone.trim(),
    });
    setIsEditing(false);
    setProfileMessage("Your personal information has been saved.");
  }

  function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordMessage("");
    setPasswordError("");

    if (!event.currentTarget.reportValidity()) return;
    if (passwords.new.length < 8) {
      setPasswordError("Your new password must be at least 8 characters.");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      setPasswordError("Your new password and confirmation do not match.");
      return;
    }
    if (passwords.current === passwords.new) {
      setPasswordError("Choose a new password different from your current one.");
      return;
    }

    setPasswords({ current: "", new: "", confirm: "" });
    setPasswordMessage(
      "Password updated in this demo. No account credentials were changed.",
    );
  }

  function confirmAction() {
    if (!dialogAction) return;
    const messages: Record<DestructiveAction, string> = {
      deactivate:
        "Account deactivation is a demo action and has not changed your account.",
      delete:
        "Account deletion is not connected in this demo. No account data was deleted.",
      logout: "Logout is not connected in this demo.",
    };
    setActionMessage(messages[dialogAction]);
    setDialogAction(null);
  }

  function passwordField(field: PasswordField, label: string, autoComplete: string) {
    const labels: Record<PasswordField, string> = {
      current: "current-password",
      new: "new-password",
      confirm: "new-password",
    };

    return (
      <label className="field-label" htmlFor={`${field}-password`}>
        {label}
        <span className="password-input-wrap">
          <input
            id={`${field}-password`}
            name={`${field}-password`}
            type={visiblePasswords[field] ? "text" : "password"}
            value={passwords[field]}
            onChange={(event) => {
              setPasswords((current) => ({
                ...current,
                [field]: event.target.value,
              }));
              setPasswordError("");
              setPasswordMessage("");
            }}
            autoComplete={autoComplete || labels[field]}
            required
            minLength={field === "new" ? 8 : undefined}
            className="field-input password-input"
          />
          <button
            type="button"
            className="password-visibility"
            aria-label={`${visiblePasswords[field] ? "Hide" : "Show"} ${label.toLowerCase()}`}
            onClick={() =>
              setVisiblePasswords((current) => ({
                ...current,
                [field]: !current[field],
              }))
            }
          >
            <Icon name={visiblePasswords[field] ? "eyeOff" : "eye"} className="size-[18px]" />
          </button>
        </span>
      </label>
    );
  }

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <a href="/profile" className="brand" aria-label="Sniply home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>sniply</span>
        </a>

        <div className="workspace-switcher">
          <span className="workspace-avatar">A</span>
          <span className="workspace-copy">
            <span className="workspace-label">WORKSPACE</span>
            <span className="workspace-name">Acme Studio</span>
          </span>
          <Icon name="chevron" className="size-4 workspace-chevron" />
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          <span className="nav-section-label">MENU</span>
          {navigation.map((item) => {
            const active = item.label === "Profile";
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
              >
                <Icon name={item.icon} className="size-[19px]" />
                <span>{item.label}</span>
                {active && <span className="nav-active-dot" />}
              </a>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <Icon name="shield" className="size-[18px]" />
            </div>
            <p>Need a hand?</p>
            <span>Our team is here to help.</span>
            <a href="mailto:hello@sniply.io">
              Contact support <Icon name="arrow" className="size-3.5" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setDialogAction("logout")}
            className="logout-button"
          >
            <Icon name="logout" className="size-[19px]" />
            Log out
          </button>
          <div className="sidebar-user">
            <div className="avatar avatar-small">OR</div>
            <div className="sidebar-user-copy">
              <span>{profile.fullName}</span>
              <span>{profile.email}</span>
            </div>
            <button
              type="button"
              onClick={() => setDialogAction("logout")}
              className="user-more"
              aria-label="Open account actions"
            >
              ···
            </button>
          </div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <Icon name="chevron" className="size-3.5" />
            <span className="breadcrumb-current">Profile</span>
          </div>
          <div className="topbar-right">
            <span className="topbar-date">Tuesday, June 18, 2024</span>
            <span className="topbar-divider" />
            <div className="avatar avatar-top">OR</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-intro">
            <div>
              <span className="eyebrow">YOUR ACCOUNT</span>
              <h1>Profile settings</h1>
              <p>Manage your personal information and account preferences.</p>
            </div>
            <div className="secure-badge">
              <Icon name="shield" className="size-4" />
              Your account is secure
            </div>
          </div>

          <section className="profile-hero" aria-labelledby="profile-summary-title">
            <div className="profile-hero-main">
              <div className="avatar avatar-large" aria-label="Olivia Rhye initials">
                OR
                <span className="avatar-presence" />
              </div>
              <div className="hero-identity">
                <div className="hero-name-row">
                  <h2 id="profile-summary-title">{profile.fullName}</h2>
                  <span className="status-pill">
                    <span />
                    Active
                  </span>
                </div>
                <p>{profile.email}</p>
                <div className="hero-meta">
                  <span>
                    <Icon name="user" className="size-3.5" />
                    @{profile.username}
                  </span>
                  <span className="hero-meta-divider" />
                  <span>Member since Jan 2023</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={startEditing}
              className="button button-secondary hero-edit"
            >
              <Icon name="user" className="size-4" />
              Edit profile
            </button>
          </section>

          <div className="settings-layout">
            <div className="settings-column">
              <section className="settings-card" aria-labelledby="personal-title">
                <div className="card-heading">
                  <div className="card-icon">
                    <Icon name="user" className="size-[18px]" />
                  </div>
                  <div>
                    <h2 id="personal-title">Personal information</h2>
                    <p>Update your details and how people find you.</p>
                  </div>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={startEditing}
                      className="text-button card-heading-action"
                    >
                      Edit
                    </button>
                  )}
                </div>

                <form onSubmit={saveProfile} noValidate>
                  <div className="fields-grid">
                    <Field
                      label="Full name"
                      name="full-name"
                      value={draft.fullName}
                      onChange={(fullName) =>
                        setDraft((current) => ({ ...current, fullName }))
                      }
                      disabled={!isEditing}
                      autoComplete="name"
                    />
                    <Field
                      label="Email address"
                      name="email-address"
                      value={draft.email}
                      onChange={(email) =>
                        setDraft((current) => ({ ...current, email }))
                      }
                      disabled={!isEditing}
                      type="email"
                      autoComplete="email"
                    />
                    <Field
                      label="Username"
                      name="username"
                      value={draft.username}
                      onChange={(username) =>
                        setDraft((current) => ({ ...current, username }))
                      }
                      disabled={!isEditing}
                      autoComplete="username"
                    />
                    <Field
                      label="Job title or organization"
                      name="job-title"
                      value={draft.role}
                      onChange={(role) =>
                        setDraft((current) => ({ ...current, role }))
                      }
                      disabled={!isEditing}
                      autoComplete="organization-title"
                    />
                    <Field
                      label="Country or timezone"
                      name="timezone"
                      value={draft.timezone}
                      onChange={(timezone) =>
                        setDraft((current) => ({ ...current, timezone }))
                      }
                      disabled={!isEditing}
                      autoComplete="country-name"
                    />
                  </div>
                  {(profileError || profileMessage) && (
                    <p
                      className={`form-message ${profileError ? "message-error" : "message-success"}`}
                      role={profileError ? "alert" : "status"}
                    >
                      {profileError || profileMessage}
                    </p>
                  )}
                  {isEditing && (
                    <div className="form-actions">
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="button button-quiet"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="button button-primary">
                        Save changes
                      </button>
                    </div>
                  )}
                </form>
              </section>

              <section className="settings-card" aria-labelledby="password-title">
                <div className="card-heading">
                  <div className="card-icon">
                    <Icon name="shield" className="size-[18px]" />
                  </div>
                  <div>
                    <h2 id="password-title">Password</h2>
                    <p>Choose a strong password to keep your account safe.</p>
                  </div>
                </div>
                <form onSubmit={updatePassword} className="password-form" noValidate>
                  {passwordField("current", "Current password", "current-password")}
                  <div className="password-new-row">
                    {passwordField("new", "New password", "new-password")}
                    {passwordField(
                      "confirm",
                      "Confirm new password",
                      "new-password",
                    )}
                  </div>
                  <div className="strength-row" aria-live="polite">
                    <span>Password strength</span>
                    <div
                      className="strength-bars"
                      aria-label={`${passwordStrength} of 4 password strength checks passed`}
                    >
                      {[0, 1, 2, 3].map((index) => (
                        <span
                          key={index}
                          className={
                            index < passwordStrength
                              ? passwordStrength < 2
                                ? "strength-weak"
                                : passwordStrength < 4
                                  ? "strength-medium"
                                  : "strength-strong"
                              : ""
                          }
                        />
                      ))}
                    </div>
                    <span className="strength-hint">
                      {!passwords.new
                        ? "Use 8+ characters"
                        : passwordStrength < 2
                          ? "Needs work"
                          : passwordStrength < 4
                            ? "Getting stronger"
                            : "Strong"}
                    </span>
                  </div>
                  <p className="password-hint">
                    Use at least 8 characters with a mix of letters, numbers, and
                    symbols.
                  </p>
                  {(passwordError || passwordMessage) && (
                    <p
                      className={`form-message ${passwordError ? "message-error" : "message-success"}`}
                      role={passwordError ? "alert" : "status"}
                    >
                      {passwordError || passwordMessage}
                    </p>
                  )}
                  <div className="form-actions password-actions">
                    <button
                      type="button"
                      className="button button-quiet"
                      onClick={() => {
                        setPasswords({ current: "", new: "", confirm: "" });
                        setPasswordError("");
                        setPasswordMessage("");
                      }}
                    >
                      Clear
                    </button>
                    <button type="submit" className="button button-primary">
                      Update password
                    </button>
                  </div>
                </form>
              </section>

              <section className="settings-card notifications-card" aria-labelledby="notifications-title">
                <div className="card-heading">
                  <div className="card-icon">
                    <Icon name="grid" className="size-[18px]" />
                  </div>
                  <div>
                    <h2 id="notifications-title">Notification preferences</h2>
                    <p>Choose which updates you’d like to receive.</p>
                  </div>
                </div>
                <div className="notification-list">
                  {notificationOptions.map((option) => (
                    <div className="notification-row" key={option.key}>
                      <div>
                        <h3>{option.title}</h3>
                        <p>{option.description}</p>
                      </div>
                      <Switch
                        checked={notifications[option.key]}
                        label={option.title}
                        onChange={() =>
                          setNotifications((current) => ({
                            ...current,
                            [option.key]: !current[option.key],
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
                <p className="security-note">
                  <Icon name="shield" className="size-4" />
                  Security alerts are always delivered for your protection.
                </p>
              </section>

              <section className="danger-card" aria-labelledby="danger-title">
                <div className="danger-heading">
                  <div className="danger-icon">
                    <Icon name="shield" className="size-[18px]" />
                  </div>
                  <div>
                    <h2 id="danger-title">Danger zone</h2>
                    <p>Irreversible actions for your Sniply account.</p>
                  </div>
                </div>
                <div className="danger-action">
                  <div>
                    <h3>Deactivate account</h3>
                    <p>Temporarily disable your account and links.</p>
                  </div>
                  <button
                    type="button"
                    className="button button-danger-outline"
                    onClick={() => setDialogAction("deactivate")}
                  >
                    Deactivate
                  </button>
                </div>
                <div className="danger-action">
                  <div>
                    <h3>Delete account</h3>
                    <p>Permanently delete your account and all of its data.</p>
                  </div>
                  <button
                    type="button"
                    className="button button-danger"
                    onClick={() => setDialogAction("delete")}
                  >
                    Delete account
                  </button>
                </div>
              </section>
            </div>

            <aside className="details-column" aria-label="Workspace details">
              <section className="settings-card workspace-card" aria-labelledby="workspace-title">
                <div className="card-heading">
                  <div className="card-icon">
                    <Icon name="grid" className="size-[18px]" />
                  </div>
                  <div>
                    <h2 id="workspace-title">Workspace</h2>
                    <p>Your Sniply home base.</p>
                  </div>
                </div>
                <div className="workspace-detail">
                  <span>Workspace name</span>
                  <strong>Acme Studio</strong>
                </div>
                <div className="workspace-detail">
                  <span>Workspace URL</span>
                  <strong className="slug-value">sniply.io/acme-studio</strong>
                </div>
                <div className="plan-panel">
                  <div className="plan-topline">
                    <span className="plan-label">CURRENT PLAN</span>
                    <span className="plan-status">Active</span>
                  </div>
                  <div className="plan-name-row">
                    <strong>Pro plan</strong>
                    <span>$12 <small>/ month</small></span>
                  </div>
                  <p>Unlimited short links and advanced analytics.</p>
                  <button
                    type="button"
                    className="button button-secondary manage-plan"
                    onClick={() =>
                      setActionMessage(
                        "Plan management is not connected in this demo.",
                      )
                    }
                  >
                    Manage plan <Icon name="arrow" className="size-4" />
                  </button>
                </div>
              </section>

              <section className="tip-card">
                <div className="tip-mark">
                  <span />
                  <span />
                </div>
                <h2>Make every link count.</h2>
                <p>
                  Keep your profile up to date so your workspace always feels
                  like yours.
                </p>
                <a href="/links">
                  Explore your links <Icon name="arrow" className="size-4" />
                </a>
                <div className="tip-decoration" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </section>

              <div className="account-footnote">
                <Icon name="shield" className="size-4" />
                <p>
                  Your information is encrypted and stored securely.{" "}
                  <a href="mailto:privacy@sniply.io">Learn about privacy</a>
                </p>
              </div>
            </aside>
          </div>

          <footer className="page-footer">
            <span>© 2024 Sniply, Inc.</span>
            <div>
              <a href="mailto:hello@sniply.io">Help</a>
              <a href="mailto:privacy@sniply.io">Privacy</a>
              <a href="mailto:hello@sniply.io">Terms</a>
            </div>
          </footer>
        </div>
      </main>

      {(profileMessage || passwordMessage || actionMessage) && (
        <div className="toast-message" role="status">
          <span className="toast-check">
            <Icon name="check" className="size-4" />
          </span>
          <span>{actionMessage || profileMessage || passwordMessage}</span>
          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => {
              setProfileMessage("");
              setPasswordMessage("");
              setActionMessage("");
            }}
          >
            <Icon name="close" className="size-4" />
          </button>
        </div>
      )}

      {dialogAction && (
        <div
          className="dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialogAction(null);
          }}
        >
          <div
            className="confirm-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-description"
          >
            <div className="dialog-icon">
              <Icon name="shield" className="size-5" />
            </div>
            <h2 id="confirm-title">{actionCopy[dialogAction].title}</h2>
            <p id="confirm-description">
              {actionCopy[dialogAction].description}
            </p>
            <div className="dialog-actions">
              <button
                type="button"
                onClick={() => setDialogAction(null)}
                className="button button-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmAction}
                className={
                  dialogAction === "logout"
                    ? "button button-primary"
                    : "button button-danger"
                }
              >
                {actionCopy[dialogAction].confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
