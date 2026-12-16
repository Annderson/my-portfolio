export type ContactChannelId = 'email' | 'whatsapp' | 'linkedin' | 'github' | 'portfolio';

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  url: string;
  value: string;
}

export interface ContactInformation {
  title: string;
  subtitle: string;
  channels: ContactChannel[];
}
