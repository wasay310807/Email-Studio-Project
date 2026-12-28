---
paths:
  - "campaigns/**/emails/*.md"
---

# Rules for email files

Every email file must follow these rules, in this order.

1. **Subject and preview.** The first line is `Subject: ...`, with a subject of 50 characters or fewer. The next line is `Preview: ...`, with a preview of 90 characters or fewer. Nothing goes above them, not even a title.
2. **Greeting.** Greet the reader with `{{first_name}}`.
3. **One main link.** Include exactly one main link, written as `[Button text](https://kettlebird.example/steep-club)`. Change "Button text" to suit the email, but never change the web address.
4. **Sign-off.** End the message with our sign-off, copied exactly from `brand/voice.md`.
5. **Footer.** After the sign-off, finish with the two lines below. Write them as plain text, not inside a code block, and put nothing after them.

You're getting this because you joined the Kettlebird Tea waitlist.
Kettlebird Tea, {{company_address}} · Unsubscribe: {{unsubscribe_url}}

Leave everything in double curly brackets, such as `{{first_name}}`, exactly as it is. The email tool fills these in when the email is sent.
