import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const response = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['Mohammadshayanwork@gmail.com'],
      subject: `[Portfolio] ${subject}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #30363d; padding: 20px; border-radius: 8px; background-color: #0d1117; color: #e5e2e1;">
          <h2 style="color: #58a6ff; border-bottom: 1px solid #30363d; padding-bottom: 10px;">New Message from Portfolio</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #161b22; border-radius: 4px; border: 1px solid #30363d;">
            <p style="white-space: pre-wrap; margin: 0;">${message}</p>
          </div>
        </div>
      `,
    });

    if (response.error) {
      return Response.json(response.error, { status: 500 });
    }

    return Response.json({ success: true, data: response.data });
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}
