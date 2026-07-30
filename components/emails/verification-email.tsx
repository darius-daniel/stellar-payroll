import type { CSSProperties } from "react";

type VerificationEmailProps = {
  brandName?: string;
  recipientName?: string;
  verificationUrl?: string;
  verificationCode?: string;
  expiryMinutes?: number;
  supportEmail?: string;
};

// Palette (email-safe hex values; email clients don't support CSS variables/oklch)
const colors = {
  page: "#f4f5f7",
  card: "#ffffff",
  border: "#e6e8eb",
  ink: "#1a1a1a",
  muted: "#6b7280",
  accent: "#2563eb",
  accentInk: "#ffffff",
  codeBg: "#f4f5f7",
};

const fontStack =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function VerificationEmail({
  brandName = "Stellar Payroll",
  recipientName = "there",
  verificationUrl = "https://stellar-payroll.com/verify?token=example",
  verificationCode = "824193",
  expiryMinutes = 30,
  supportEmail = "support@stellar-payroll.com",
}: VerificationEmailProps) {
  const outer: CSSProperties = {
    margin: 0,
    padding: 0,
    width: "100%",
    backgroundColor: colors.page,
  };

  const container: CSSProperties = {
    width: "100%",
    maxWidth: 480,
    margin: "0 auto",
  };

  const cell: CSSProperties = {
    padding: "0 16px",
  };

  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} style={outer}>
      <tbody>
        <tr>
          <td align="center" style={{ padding: "32px 0" }}>
            {/* Preheader (hidden preview text) */}
            <div
              style={{
                display: "none",
                overflow: "hidden",
                lineHeight: 1,
                maxHeight: 0,
                maxWidth: 0,
                opacity: 0,
              }}
            >
              Confirm your email address to finish setting up your {brandName}{" "}
              account.
            </div>

            <table
              role="presentation"
              cellPadding={0}
              cellSpacing={0}
              style={container}
            >
              <tbody>
                {/* Brand */}
                <tr>
                  <td
                    style={{ ...cell, paddingBottom: 20, textAlign: "center" }}
                  >
                    <span
                      style={{
                        fontFamily: fontStack,
                        fontSize: 20,
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                        color: colors.ink,
                      }}
                    >
                      {brandName}
                    </span>
                  </td>
                </tr>

                {/* Card */}
                <tr>
                  <td style={cell}>
                    <table
                      role="presentation"
                      cellPadding={0}
                      cellSpacing={0}
                      style={{
                        width: "100%",
                        backgroundColor: colors.card,
                        borderRadius: 12,
                        border: `1px solid ${colors.border}`,
                      }}
                    >
                      <tbody>
                        <tr>
                          <td style={{ padding: "40px 32px" }}>
                            <h1
                              style={{
                                margin: "0 0 12px",
                                fontFamily: fontStack,
                                fontSize: 22,
                                fontWeight: 700,
                                lineHeight: 1.3,
                                color: colors.ink,
                              }}
                            >
                              Verify your email address
                            </h1>

                            <p
                              style={{
                                margin: "0 0 24px",
                                fontFamily: fontStack,
                                fontSize: 15,
                                lineHeight: 1.6,
                                color: colors.muted,
                              }}
                            >
                              Hi {recipientName}, thanks for signing up for{" "}
                              {brandName}. Please confirm that this is your
                              email address by clicking the button below.
                            </p>

                            {/* Button */}
                            <table
                              role="presentation"
                              cellPadding={0}
                              cellSpacing={0}
                            >
                              <tbody>
                                <tr>
                                  <td
                                    style={{
                                      borderRadius: 8,
                                      backgroundColor: colors.accent,
                                    }}
                                  >
                                    <a
                                      href={verificationUrl}
                                      style={{
                                        display: "inline-block",
                                        padding: "13px 28px",
                                        fontFamily: fontStack,
                                        fontSize: 15,
                                        fontWeight: 600,
                                        lineHeight: 1,
                                        color: colors.accentInk,
                                        textDecoration: "none",
                                        borderRadius: 8,
                                      }}
                                    >
                                      Verify email address
                                    </a>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            {/* Code fallback */}
                            <p
                              style={{
                                margin: "28px 0 8px",
                                fontFamily: fontStack,
                                fontSize: 13,
                                lineHeight: 1.6,
                                color: colors.muted,
                              }}
                            >
                              Or enter this verification code:
                            </p>
                            <div
                              style={{
                                display: "inline-block",
                                padding: "12px 20px",
                                backgroundColor: colors.codeBg,
                                borderRadius: 8,
                                fontFamily: "'Courier New', Courier, monospace",
                                fontSize: 24,
                                fontWeight: 700,
                                letterSpacing: "0.3em",
                                color: colors.ink,
                              }}
                            >
                              {verificationCode}
                            </div>

                            {/* Divider */}
                            <div
                              style={{
                                borderTop: `1px solid ${colors.border}`,
                                margin: "28px 0",
                              }}
                            />

                            <p
                              style={{
                                margin: "0 0 8px",
                                fontFamily: fontStack,
                                fontSize: 13,
                                lineHeight: 1.6,
                                color: colors.muted,
                              }}
                            >
                              This link and code will expire in {expiryMinutes}
                              &nbsp;minutes. If you didn&apos;t create a{" "}
                              {brandName} account, you can safely ignore this
                              email.
                            </p>

                            <p
                              style={{
                                margin: 0,
                                fontFamily: fontStack,
                                fontSize: 13,
                                lineHeight: 1.6,
                                color: colors.muted,
                                wordBreak: "break-all",
                              }}
                            >
                              Button not working? Paste this URL into your
                              browser:{" "}
                              <a
                                href={verificationUrl}
                                style={{
                                  color: colors.accent,
                                  textDecoration: "underline",
                                }}
                              >
                                {verificationUrl}
                              </a>
                            </p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>

                {/* Footer */}
                <tr>
                  <td
                    style={{
                      ...cell,
                      padding: "24px 32px",
                      textAlign: "center",
                    }}
                  >
                    <p
                      style={{
                        margin: "0 0 6px",
                        fontFamily: fontStack,
                        fontSize: 12,
                        lineHeight: 1.6,
                        color: colors.muted,
                      }}
                    >
                      Need help? Contact us at{" "}
                      <a
                        href={`mailto:${supportEmail}`}
                        style={{ color: colors.accent, textDecoration: "none" }}
                      >
                        {supportEmail}
                      </a>
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: fontStack,
                        fontSize: 12,
                        lineHeight: 1.6,
                        color: colors.muted,
                      }}
                    >
                      &copy; {new Date().getFullYear()} {brandName}, Inc. All
                      rights reserved.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
