import {generateOTP} from "./generate.otp.js";
export const otpTemplate = (otp) => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your OTP Code</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial,sans-serif;">

  <table align="center" width="100%" cellpadding="0" cellspacing="0"
    style="padding:40px 0;">

    <tr>
      <td align="center">

        <table width="420" cellpadding="0" cellspacing="0"
          style="background:#ffffff; border-radius:12px; overflow:hidden;">

          <tr>
            <td align="center"
              style="background:#007bff; color:white; padding:20px;">
              <h2>🔐 Secure Verification</h2>
            </td>
          </tr>

          <tr>
            <td style="padding:30px 25px; text-align:center; color:#333;">

              <h3>Your One-Time Password (OTP)</h3>

              <p style="color:#666;">
                Use the following OTP to complete your verification.
                This code is valid for <strong>5 minutes</strong>.
              </p>

              <div style="font-size:32px; letter-spacing:8px;
                margin:25px 0; color:#007bff; font-weight:bold;">
                {{${generateOTP()}}
              </div>

              <p style="color:#888;">
                Please do not share this code with anyone.
              </p>

            </td>
          </tr>

          <tr>
            <td align="center"
              style="background:#f8f9fa; padding:15px; color:#999;">
              © 2026 Your Company. All rights reserved.
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
};
