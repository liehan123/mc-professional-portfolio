export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  event: string;
  quote: string;
  image: string;
}

export enum EventTone {
  FORMAL = 'Formal & Elegan',
  CASUAL = 'Santai & Akrab',
  HYPE = 'Semangat & Hype',
  HUMOROUS = 'Humoris & Menghibur'
}

export interface ScriptRequest {
  eventType: string;
  tone: EventTone;
  details: string;
}