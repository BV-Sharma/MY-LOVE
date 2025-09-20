# EmailJS Setup Guide for Message Delivery

To make the message feature work so that Bhoomika's messages reach you, follow these steps:

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Note down your **Service ID**

## Step 3: Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template content:

**Subject:** Message from Bhoomika 💕

**Content:**
```
Hi Vinayaka,

You have received a sweet message from Bhoomika:

"{{message}}"

From: {{from_name}}
Reply to: {{reply_to}}

With love,
Your Website 💕
```

4. Save the template and note down your **Template ID**

## Step 4: Get Public Key
1. Go to "Account" in your EmailJS dashboard
2. Find your **Public Key** (also called User ID)

## Step 5: Update the Code
1. Open `script.js` file
2. Replace `YOUR_PUBLIC_KEY` with your actual public key
3. Replace `YOUR_SERVICE_ID` with your service ID
4. Replace `YOUR_TEMPLATE_ID` with your template ID

## Step 6: Test
1. Deploy your website
2. Have Bhoomika send a test message
3. Check your email inbox!

## Alternative: Simple Form Submission
If EmailJS seems complex, you can also use:
- Formspree.io
- Netlify Forms
- Getform.io

Just replace the EmailJS code with their form submission code.

## Important Notes:
- The free EmailJS plan allows 200 emails per month
- Make sure to test the setup before sharing with Bhoomika
- You can customize the email template to make it more personal

## Quick Setup (5 minutes):
1. Sign up at emailjs.com
2. Add Gmail service
3. Create template with the content above
4. Copy your IDs to the script.js file
5. Deploy and test!

Your messages will be delivered directly to your email inbox! 💕
