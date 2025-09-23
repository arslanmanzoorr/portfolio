'use server';

import { z } from 'zod';

const ContactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  service: z.string().min(1, 'Please select a service.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function handleContactForm(data: z.infer<typeof ContactFormSchema>) {
  const validatedFields = ContactFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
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
    message: 'Thank you for your message! I will get back to you shortly.',
  };
}
