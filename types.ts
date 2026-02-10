export type Language = 'KR' | 'EN';

export interface Content {
  nav: {
    manufacturing: string;
    business: string;
    about: string;
    careers: string;
    ir: string;
    contact: string;
  };
  hero: {
    slogan: string;
    intro: string;
  };
  about: {
    title: string;
    philosophy: string;
    philosophyDesc: string;
    coreValues: string[];
  };
  products: {
    title: string;
    lpmTitle: string;
    lpmDesc: string;
    efemTitle: string;
    efemDesc: string;
  };
  vision: {
    title: string;
    desc: string;
  };
  contact: {
    title: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    address: string;
    phone: string;
    fax: string;
  };
}