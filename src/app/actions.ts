'use server';

import { z } from 'zod';

const ContactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  service: z.string({ required_error: 'Please select a service.' }).min(1, { message: 'Please select a service.' }),
  message: z.string().min(10, { message: 'Please provide a detailed message of at least 10 characters.' }),
});

export async function handleContactForm(data: z.infer<typeof ContactFormSchema>) {
  const validatedFields = ContactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    const firstErrorMessage = Object.values(validatedFields.error.flatten().fieldErrors)[0]?.[0]
    return {
      success: false,
      message: firstErrorMessage ?? 'Invalid form data. Please check your entries.',
    };
  }

  const webhookUrl = 'https://n8n.arslanmanzoor.freeddns.org/webhook/7d817a68-17f4-4e95-8a30-51e56b919749';

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validatedFields.data),
    });
  } catch (error) {
    console.error('Error sending data to webhook:', error);
    // Don't block the user, but log the error for debugging.
    // The message will still appear as "sent" to the user.
  }
  
  // Return a success response to the user regardless of webhook status.
  return {
    success: true,
    message: 'Thank you for your message! I will get back to you shortly.',
  };
}
