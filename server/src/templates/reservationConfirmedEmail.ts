import { ReservationConfirmedEmailData } from "../types/reservationTypes";

export const reservationConfirmedEmail = ({
  customerName,
  tableNumber,
  guests,
}: ReservationConfirmedEmailData) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />
  <title>Reservation Confirmed</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f4f4f5;
  font-family: Arial, Helvetica, sans-serif;
">

  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    style="padding: 40px 20px;"
  >
    <tr>
      <td align="center">

        <table
          width="600"
          cellpadding="0"
          cellspacing="0"
          style="
            max-width: 600px;
            width: 100%;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
          "
        >

          <!-- Header -->

          <tr>
            <td style="
              background-color: #111827;
              padding: 24px 30px;
              text-align: center;
            ">
              <h1 style="
                margin: 0;
                color: #ffffff;
                font-size: 24px;
              ">
                Restaurant CRM
              </h1>
            </td>
          </tr>

          <!-- Content -->

          <tr>
            <td style="padding: 35px 30px;">

              <h2 style="
                margin: 0 0 15px;
                color: #111827;
                font-size: 24px;
              ">
                Reservation Confirmed
              </h2>

              <p style="
                margin: 0 0 25px;
                color: #4b5563;
                font-size: 16px;
                line-height: 1.6;
              ">
                A reservation has been successfully confirmed.
              </p>

              <!-- Reservation information -->

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="
                  background-color: #f9fafb;
                  border-radius: 8px;
                  padding: 20px;
                "
              >

                <tr>
                  <td style="
                    color: #6b7280;
                    font-size: 14px;
                    padding-bottom: 8px;
                  ">
                    Customer
                  </td>

                  <td
                    align="right"
                    style="
                      color: #111827;
                      font-size: 16px;
                      font-weight: bold;
                      padding-bottom: 8px;
                    "
                  >
                    ${customerName}
                  </td>
                </tr>

                <tr>
                  <td style="
                    color: #6b7280;
                    font-size: 14px;
                    padding-bottom: 8px;
                  ">
                    Table
                  </td>

                  <td
                    align="right"
                    style="
                      color: #111827;
                      font-size: 14px;
                      font-weight: bold;
                      padding-bottom: 8px;
                    "
                  >
                    Table #${tableNumber}
                  </td>
                </tr>

                <tr>
                  <td style="
                    color: #6b7280;
                    font-size: 14px;
                  ">
                    Guests
                  </td>

                  <td
                    align="right"
                    style="
                      color: #111827;
                      font-size: 14px;
                      font-weight: bold;
                    "
                  >
                    ${guests}
                  </td>
                </tr>

              </table>

              <!-- Button -->

              <div style="
                text-align: center;
                margin-top: 30px;
              ">

                <a
                  href="${process.env.FRONTEND_URL}/dashboard/reservations/"
                  style="
                    display: inline-block;
                    padding: 13px 24px;
                    background-color: #ff6b00;
                    color: #ffffff;
                    text-decoration: none;
                    font-size: 15px;
                    font-weight: bold;
                    border-radius: 8px;
                  "
                >
                  Open Reservations
                </a>

              </div>

            </td>
          </tr>

          <!-- Footer -->

          <tr>
            <td style="
              padding: 20px 30px;
              background-color: #f9fafb;
              text-align: center;
            ">

              <p style="
                margin: 0;
                color: #9ca3af;
                font-size: 13px;
              ">
                This is an automated notification from Restaurant CRM.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
