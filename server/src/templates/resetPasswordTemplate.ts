export const resetPasswordTemplate = (firstName: string, resetUrl: string) => {
  return `
    <div
      style="
        max-width:600px;
        margin:auto;
        padding:40px;
        background:#ffffff;
        border-radius:12px;
        font-family:Arial,sans-serif;
      "
    >
      <h1 style="color:#2563eb;">
        Restaurant CRM
      </h1>

      <p>Hello ${firstName},</p>

      <p>
        We received a request to reset your password.
      </p>

      <a
        href="${resetUrl}"
        style="
          display:inline-block;
          background:#2563eb;
          color:white;
          text-decoration:none;
          padding:12px 20px;
          border-radius:8px;
        "
      >
        Reset Password
      </a>

      <p style="margin-top:20px;">
        This link will expire in 15 minutes.
      </p>
    </div>
  `;
};
