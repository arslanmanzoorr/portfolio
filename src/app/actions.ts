'use server';

import { z } from 'zod';

const ContactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function handleContactForm(data: z.infer<typeof ContactFormSchema>) {
  const validatedFields = ContactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Invalid form data.',
    };
  }
  
  // In a real application, you would process the data here:
  // - Send an email
  // - Save to a database
  // - Trigger a workflow
  console.log('Received contact form submission:');
  console.log(validatedFields.data);

  // Simulate a successful submission
  return {
    success: true,
    message: 'Form submitted successfully.',
  };
}
