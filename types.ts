
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  origin: string;
  destination: string;
  shiftingType: string;
  shiftingDate: string;
}
