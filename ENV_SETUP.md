# Environment Variables Setup

The Guardian Coach requires the following environment variables to be configured for email functionality and API access.

## Required Environment Variables

### Email Configuration (Resend API)

```bash
RESEND_API_KEY=your_resend_api_key_here
BOOKING_SENDER_EMAIL=noreply@the-guardian.co.ke
BOOKING_RECEIVER_EMAIL=theguardianbus@gmail.com
```

### Contact Information

The contact email is configured in `data/company.ts`:
- Email: `theguardianbus@gmail.com`
- Phone: `0735 242 920`
- WhatsApp: `254735242920`

## Setting Environment Variables

### Local Development

Copy the template file and rename it:

```bash
cp env-template.txt .env.local
```

Then edit `.env.local` and add your actual Resend API key:

```env
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=theguardianbus@gmail.com
BOOKING_RECEIVER_EMAIL=theguardianbus@gmail.com
```

### Vercel Deployment

Add these environment variables in your Vercel project settings:

1. Go to your Vercel project dashboard
2. Navigate to Settings → Environment Variables
3. Add the following variables:

| Name | Value | Environment |
|------|-------|-------------|
| RESEND_API_KEY | Your Resend API key | Production, Preview, Development |
| BOOKING_SENDER_EMAIL | noreply@the-guardian.co.ke | Production, Preview, Development |
| BOOKING_RECEIVER_EMAIL | theguardianbus@gmail.com | Production, Preview, Development |

## Security Notes

- **IMPORTANT**: Never commit `.env.local` or `.env` files to version control
- The `.gitignore` file already prevents these files from being committed
- Environment variables are accessible server-side only
- Keep your API keys secure and rotate them if compromised

## Testing

After setting up environment variables, restart your development server:

```bash
pnpm dev
```

For production builds, Vercel will automatically use the environment variables configured in your project settings.
