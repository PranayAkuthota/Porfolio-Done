export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot field. Real visitors never see or fill it. */
  website: string;
}

export interface ContactResponse {
  ok: boolean;
  message: string;
}
