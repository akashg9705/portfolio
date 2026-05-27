import smtplib
import uuid
import logging
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from app.config import settings
from app.schemas import ContactSubmissionCreate

# Set up logging
logger = logging.getLogger("app.mailer")
logging.basicConfig(level=logging.INFO)

def send_contact_email(submission: ContactSubmissionCreate) -> dict:
    """
    Sends the contact submission form details via email.
    If SMTP credentials are not configured, it runs in development mode,
    logging the formatted HTML email details to the console instead of sending.
    """
    submission_id = str(uuid.uuid4())
    now = datetime.utcnow()
    
    # Recipient and Sender setup
    to_email = settings.TO_EMAIL
    from_email = settings.SMTP_FROM_EMAIL or settings.SMTP_USER or "portfolio@localhost"
    
    subject = f"[PORTFOLIO COMMS] New transmission from {submission.name}"
    
    # Cyberpunk-themed HTML body
    html_content = f"""
    <html>
      <body style="margin: 0; padding: 0; background-color: #05060b; font-family: 'Courier New', Courier, monospace;">
        <div style="max-width: 600px; margin: 40px auto; background-color: #0b0d19; border: 2px solid #00f0ff; border-radius: 4px; overflow: hidden; box-shadow: 0 0 20px rgba(0, 240, 255, 0.25);">
          
          <!-- Banner Header -->
          <div style="background: linear-gradient(135deg, #00f0ff 0%, #ff007f 100%); padding: 25px; text-align: center; border-bottom: 2px solid #ff007f;">
            <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: 4px; text-transform: uppercase; text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);">
              [SYSTEM ALERT]
            </h1>
            <p style="margin: 5px 0 0 0; color: #05060b; font-size: 11px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase;">
              NEW COMMS PAYLOAD TRANSMITTED
            </p>
          </div>
          
          <!-- Metadata Table -->
          <div style="padding: 30px; color: #ffffff; font-size: 14px; line-height: 1.6;">
            <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 15px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #00f0ff; font-size: 14px; letter-spacing: 2px; text-transform: uppercase;">
                &gt; TRANSMISSION_METADATA
              </h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                <tr>
                  <td style="padding: 6px 0; color: #a8b2d1; width: 120px; font-weight: bold; text-transform: uppercase;">SENDER_ID:</td>
                  <td style="padding: 6px 0; color: #ffffff; font-weight: bold;">{submission.name}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a8b2d1; font-weight: bold; text-transform: uppercase;">COMM_ADDR:</td>
                  <td style="padding: 6px 0;"><a href="mailto:{submission.email}" style="color: #ff007f; text-decoration: none; font-weight: bold;">{submission.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a8b2d1; font-weight: bold; text-transform: uppercase;">TIMESTAMP:</td>
                  <td style="padding: 6px 0; color: #ffffff;">{now.strftime('%Y-%m-%d %H:%M:%S UTC')}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a8b2d1; font-weight: bold; text-transform: uppercase;">PAYLOAD_ID:</td>
                  <td style="padding: 6px 0; color: #a8b2d1; font-size: 11px; font-family: monospace;">{submission_id}</td>
                </tr>
              </table>
            </div>
            
            <!-- Payload Message -->
            <div>
              <h3 style="margin: 0 0 10px 0; color: #00f0ff; font-size: 14px; letter-spacing: 2px; text-transform: uppercase;">
                &gt; PAYLOAD_CONTENT
              </h3>
              <div style="background-color: #07080f; border-left: 3px solid #ff007f; padding: 20px; color: #e2e8f0; font-family: 'Rajdhani', 'Segoe UI', sans-serif; font-size: 15px; border-radius: 2px; white-space: pre-wrap; word-break: break-word;">{submission.message}</div>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="background-color: #07080f; padding: 15px; text-align: center; border-top: 1px solid rgba(255, 255, 255, 0.05); font-size: 9px; color: #4a5568; letter-spacing: 1px;">
            SYSTEM // PORTFOLIO_UPLINK_V1 // ENCRYPTED_VIA_SMTP_LINK
          </div>
          
        </div>
      </body>
    </html>
    """

    # Check if SMTP details are configured
    if not settings.SMTP_HOST or not settings.SMTP_USER:
        logger.warning("[MAILER] SMTP_HOST or SMTP_USER not set. Running in DEVELOPMENT fallback mode.")
        print("\n" + "="*80)
        print(" [DEVELOPMENT FALLBACK MAILER] NEW CONTACT SUBMISSION DETAILS:")
        print(f" Message ID: {submission_id}")
        print(f" Timestamp:  {now.isoformat()}")
        print(f" From Name:  {submission.name}")
        print(f" From Email: {submission.email}")
        print(f" Message:\n{submission.message}")
        print("="*80 + "\n")
        
        return {
            "id": submission_id,
            "name": submission.name,
            "email": submission.email,
            "message": submission.message,
            "created_at": now
        }
        
    # Send via SMTP
    try:
        # Prepare message
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = from_email
        msg["To"] = to_email
        
        # Attach HTML content
        msg.attach(MIMEText(html_content, "html"))
        
        # Connect to SMTP Server
        logger.info(f"[MAILER] Establishing SMTP connection to {settings.SMTP_HOST}:{settings.SMTP_PORT}...")
        if settings.SMTP_PORT == 465:
            server = smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, timeout=10)
        else:
            server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=10)
            if settings.SMTP_PORT == 587:
                server.starttls()
                
        # Authenticate and send
        if settings.SMTP_USER and settings.SMTP_PASSWORD:
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            
        logger.info(f"[MAILER] Sending email from {from_email} to {to_email}...")
        server.sendmail(from_email, [to_email], msg.as_string())
        server.quit()
        logger.info(f"[MAILER] Email successfully sent for submission {submission_id}.")
        
    except Exception as e:
        logger.error(f"[MAILER ERROR] Failed to send email via SMTP: {e}")
        # Re-raise so FastAPI returns an 500 error instead of failing silently in production
        raise RuntimeError(f"Email delivery service failed: {e}")
        
    return {
        "id": submission_id,
        "name": submission.name,
        "email": submission.email,
        "message": submission.message,
        "created_at": now
    }
