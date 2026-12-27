---
title: "How to build a free contact form that saves to Google Sheets"
description: "A step-by-step guide to a contact form without a server: plain HTML, a small Google Apps Script and a Google Sheet that stores every message."
date: 2026-01-02
updated: 2026-12-27
tags: [Web development, Google Apps Script, Tutorial]
---

A contact form is a must-have for any portfolio or business website. In this tutorial, I’ll show how to build a **full-stack contact form** that stores messages directly into **Google Sheets**, without using a traditional backend server.

## Architecture Overview

The system works as follows:

`Frontend Form` → `JavaScript Fetch` → `Google Apps Script` → `Google Sheet`

This approach is small and free, and it suits portfolio websites well.

## Frontend Contact Form

```html
<form id="contactForm">
  <input name="name" placeholder="Your Name" required />
  <input name="email" type="email" placeholder="Your Email" required />
  <input name="subject" placeholder="Subject" required />
  <textarea name="message" placeholder="Message"></textarea>
  <button type="submit">Send</button>
</form>
```

### JavaScript Submit Handler

```javascript
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: form.name.value,
    email: form.email.value,
    subject: form.subject.value,
    message: form.message.value
  };

  await fetch(WEB_APP_URL, {
    method: "POST",
    mode: "no-cors", // Crucial for Google Apps Script
    body: JSON.stringify(data) // sent as plain text, which no-cors allows
  });

  form.reset();
  alert("Message Sent!");
});
```

## Google Apps Script Backend

To handle the data, we use Google Apps Script.

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name,
    data.email,
    data.subject,
    data.message
  ]);

  return ContentService.createTextOutput("Success");
}
```

## Deployment Steps

1.  **Create Google Sheet** with headers (Date, Name, Email, Subject, Message).
2.  Open **Extensions** → **Apps Script**.
3.  Paste the code above into `Code.gs`.
4.  **Deploy as Web App**:
    *   Execute as: **Me**
    *   Who has access: **Anyone**
5.  **Copy deployment URL** and use it as your `WEB_APP_URL`.

Once deployed, the form works on any website. One limit to know: in `no-cors` mode the browser hides the reply, so your page cannot confirm that the row was saved. Send yourself a test message, and always show an email address as a backup.

## Why This Approach Works

*   **No backend server required** – completely serverless.
*   **Free and reliable** – powered by Google's infrastructure.
*   **Easy Maintenance** – data is instantly viewable in a spreadsheet.
*   **Perfect for portfolios** – simple setup for low-volume forms.

## Conclusion

This tutorial demonstrates how full-stack problems can be solved using simple, serverless tools. Google Sheets combined with Apps Script offers a powerful alternative for lightweight data storage.
