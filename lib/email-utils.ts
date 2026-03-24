import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'noreply@neural-claw-2k26.com'
const SUPPORT_EMAIL = 'support@neural-claw-2k26.com'

export interface TicketEmailData {
  email: string
  name: string
  tier: string
  quantity: number
  qr_code: string
  event_date: string
}

export interface BoothEmailData {
  email: string
  company_name: string
  booth_number: number
  booth_name: string
  price: number
  event_date: string
}

export interface SponsorshipEmailData {
  email: string
  company_name: string
  tier: string
  amount: number
  invoice_id: string
  due_date: string
}

/**
 * Send ticket confirmation email
 */
export async function sendTicketEmail(data: TicketEmailData) {
  const { email, name, tier, quantity, qr_code, event_date } = data

  const tierLabels: Record<string, string> = {
    explorer: 'Neural Explorer',
    developer: 'Core Developer',
    executive: 'Synapse Executive',
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #00f3ff 0%, #7c3aed 100%); color: white; padding: 20px; text-align: center; border-radius: 8px; }
          .content { margin: 20px 0; padding: 20px; background: #f9f9f9; border-radius: 8px; }
          .qr-section { text-align: center; margin: 20px 0; }
          .qr-section img { max-width: 200px; }
          .details { background: white; padding: 15px; border-left: 4px solid #00f3ff; margin: 15px 0; }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
          .button { display: inline-block; background: #00f3ff; color: black; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>NEURAL-CLAW 2K26</h1>
            <p>Your Digital Ticket Awaits</p>
          </div>

          <div class="content">
            <h2>Hello ${name},</h2>
            <p>Your ticket purchase is confirmed! You're all set for NEURAL-CLAW 2K26.</p>

            <div class="details">
              <p><strong>Ticket Type:</strong> ${tierLabels[tier] || tier}</p>
              <p><strong>Quantity:</strong> ${quantity}</p>
              <p><strong>Event Date:</strong> ${event_date}</p>
              <p><strong>Status:</strong> Active ✓</p>
            </div>

            <p>Your unique QR code below grants you entry to the event. Keep it safe!</p>

            <div class="qr-section">
              <p><em>QR Code</em></p>
              <p style="font-family: monospace; background: white; padding: 10px; border: 1px solid #ddd; word-break: break-all;">
                ${qr_code}
              </p>
              <p style="font-size: 12px; color: #666;">Show this code at check-in</p>
            </div>

            <p>
              <strong>What's Next?</strong><br>
              1. Add this email to your contacts for important updates<br>
              2. Join our community Slack for live updates<br>
              3. Arrive 15 minutes early for smooth check-in
            </p>

            <div style="text-align: center;">
              <a href="https://neural-claw-2k26.com" class="button">View Event Details</a>
            </div>
          </div>

          <div class="footer">
            <p>Questions? Reply to this email or contact us at ${SUPPORT_EMAIL}</p>
            <p>© 2026 NEURAL-CLAW. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: `Your NEURAL-CLAW 2K26 Ticket - ${tierLabels[tier] || tier}`,
      html,
    })

    console.log('[v0] Ticket email sent:', result)
    return result
  } catch (error) {
    console.error('[v0] Error sending ticket email:', error)
    throw error
  }
}

/**
 * Send booth purchase confirmation email
 */
export async function sendBoothEmail(data: BoothEmailData) {
  const { email, company_name, booth_number, booth_name, price, event_date } = data

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #7c3aed 0%, #00f3ff 100%); color: white; padding: 20px; text-align: center; border-radius: 8px; }
          .content { margin: 20px 0; padding: 20px; background: #f9f9f9; border-radius: 8px; }
          .booth-card { background: white; padding: 20px; border: 2px solid #7c3aed; border-radius: 8px; margin: 15px 0; }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
          .button { display: inline-block; background: #7c3aed; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>NEURAL-CLAW 2K26</h1>
            <p>Booth Purchase Confirmed</p>
          </div>

          <div class="content">
            <h2>Welcome, ${company_name}!</h2>
            <p>Your booth reservation for NEURAL-CLAW 2K26 is confirmed!</p>

            <div class="booth-card">
              <p><strong>Booth Number:</strong> #${booth_number}</p>
              <p><strong>Booth Name:</strong> ${booth_name}</p>
              <p><strong>Amount Paid:</strong> $${price.toFixed(2)}</p>
              <p><strong>Event Date:</strong> ${event_date}</p>
              <p><strong>Status:</strong> Confirmed ✓</p>
            </div>

            <p>
              <strong>Next Steps:</strong><br>
              1. You can now access the booth marketplace<br>
              2. View your booth on the interactive floor plan<br>
              3. Set up your booth details and branding<br>
              4. Connect with other exhibitors
            </p>

            <p>
              Want to trade your booth or explore others? Check out the P2P trading marketplace where you can list your booth or find new opportunities at dynamic prices.
            </p>

            <div style="text-align: center;">
              <a href="https://neural-claw-2k26.com/exhibitor" class="button">View Your Booth</a>
            </div>
          </div>

          <div class="footer">
            <p>Questions? Reply to this email or contact us at ${SUPPORT_EMAIL}</p>
            <p>© 2026 NEURAL-CLAW. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: `Your NEURAL-CLAW 2K26 Booth Confirmed - #${booth_number}`,
      html,
    })

    console.log('[v0] Booth email sent:', result)
    return result
  } catch (error) {
    console.error('[v0] Error sending booth email:', error)
    throw error
  }
}

/**
 * Send sponsorship invoice email
 */
export async function sendSponsorshipEmail(data: SponsorshipEmailData) {
  const { email, company_name, tier, amount, invoice_id, due_date } = data

  const tierLabels: Record<string, string> = {
    gold: 'Gold Sponsor',
    silver: 'Silver Sponsor',
    bronze: 'Bronze Sponsor',
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); color: white; padding: 20px; text-align: center; border-radius: 8px; }
          .content { margin: 20px 0; padding: 20px; background: #f9f9f9; border-radius: 8px; }
          .invoice-card { background: white; padding: 20px; border: 2px solid #fbbf24; border-radius: 8px; margin: 15px 0; }
          .amount { font-size: 24px; font-weight: bold; color: #f59e0b; margin: 10px 0; }
          .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
          .button { display: inline-block; background: #f59e0b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>NEURAL-CLAW 2K26</h1>
            <p>Sponsorship Invoice</p>
          </div>

          <div class="content">
            <h2>Hello ${company_name},</h2>
            <p>Thank you for choosing to sponsor NEURAL-CLAW 2K26! Your sponsorship package is ready.</p>

            <div class="invoice-card">
              <p><strong>Sponsorship Tier:</strong> ${tierLabels[tier] || tier}</p>
              <div class="amount">$${amount.toFixed(2)}</div>
              <p><strong>Invoice ID:</strong> ${invoice_id}</p>
              <p><strong>Due Date:</strong> ${due_date}</p>
              <p><strong>Status:</strong> Pending Payment</p>
            </div>

            <p>
              <strong>Sponsorship Benefits Include:</strong><br>
              • Logo placement on all marketing materials<br>
              • Booth at the event<br>
              • Speaking opportunity<br>
              • Social media promotion<br>
              • Premium networking access
            </p>

            <p style="margin-top: 20px;">
              An invoice has been sent to your email. Please review the attached invoice and proceed with payment by the due date.
            </p>

            <div style="text-align: center;">
              <a href="https://neural-claw-2k26.com/sponsor/dashboard" class="button">View Sponsorship Details</a>
            </div>
          </div>

          <div class="footer">
            <p>Questions about your sponsorship? Contact us at ${SUPPORT_EMAIL}</p>
            <p>© 2026 NEURAL-CLAW. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: `NEURAL-CLAW 2K26 ${tierLabels[tier] || tier} Invoice - #${invoice_id}`,
      html,
    })

    console.log('[v0] Sponsorship email sent:', result)
    return result
  } catch (error) {
    console.error('[v0] Error sending sponsorship email:', error)
    throw error
  }
}
