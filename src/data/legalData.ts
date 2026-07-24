import { LegalContent, LegalPageKey } from '../types';

export const LEGAL_PAGES_DATA: Record<LegalPageKey, LegalContent> = {
  privacy: {
    key: 'privacy',
    title: 'Privacy Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'Rajathadri Guest House collects personal information such as your name, mobile phone number, email address, check-in/check-out dates, and identification documents (Aadhaar, Passport, or Voter ID) solely for processing your room reservation and fulfilling local law enforcement guest registry requirements.'
      },
      {
        heading: 'How We Use Your Data',
        body: 'Your information is used strictly to communicate booking status via WhatsApp/SMS, issue digital booking passes, provide guest assistance, and ensure safety. We do not sell, rent, or share customer information with third-party advertisers.'
      },
      {
        heading: 'Data Security & Encryption',
        body: 'All communications processed on our website and WhatsApp API are secured with end-to-end encryption. Physical ID proofs collected during check-in are kept in compliance with government regulations.'
      }
    ]
  },
  terms: {
    key: 'terms',
    title: 'Terms & Conditions',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Room Usage & Occupancy',
        body: 'Guests must strictly follow the maximum occupancy stated for each room category (2 Bed, 3 Bed, 4 Bed, or Group Hall). Additional guests beyond specified limits must be declared and charged according to extra bed rates.'
      },
      {
        heading: 'Check-in & Identification',
        body: 'A valid government-issued photo ID (Aadhaar Card, Passport, Driving License, or Voter ID) is mandatory for every adult guest at check-in. PAN cards are not accepted as proof of address.'
      },
      {
        heading: 'Code of Conduct',
        body: 'Rajathadri Guest House is located in the sacred town of Shri Kshetra Dharmasthala. Guests are required to maintain decorum and respect local spiritual values.'
      }
    ]
  },
  refund: {
    key: 'refund',
    title: 'Refund & Cancellation Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Cancellation Timeline',
        body: 'Cancellations requested 24 hours or more before the scheduled check-in time receive a 100% full refund with zero cancellation charges. Cancellations requested within 24 hours of check-in are subject to a 1-night room fee.'
      },
      {
        heading: 'Rescheduling Option',
        body: 'Guests may reschedule their booking dates free of cost up to 12 hours prior to check-in, subject to room availability.'
      },
      {
        heading: 'Refund Process Time',
        body: 'Approved refunds are credited to the original payment method (UPI/Bank Account) within 2 to 4 business hours.'
      }
    ]
  },
  booking: {
    key: 'booking',
    title: 'Booking Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Advance Booking',
        body: 'Online advance booking can be made up to 90 days in advance via our website or official WhatsApp channel (+91 74776 93209).'
      },
      {
        heading: 'Instant WhatsApp Pass',
        body: 'Upon confirmation, an official WhatsApp reservation voucher will be sent to your registered mobile number containing your booking code and contact details.'
      },
      {
        heading: 'Peak Season Advisory',
        body: 'During peak temple pilgrimage months (November to February, Shivaratri, and Lakshadeepotsava), rooms are allocated on a strictly pre-confirmed basis.'
      }
    ]
  },
  payment: {
    key: 'payment',
    title: 'Payment Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Accepted Payment Methods',
        body: 'We accept payments via Google Pay, PhonePe, Paytm, BHIM UPI, Debit/Credit Cards, Net Banking, and direct Cash at reception.'
      },
      {
        heading: 'Advance Deposit',
        body: 'A minimal advance deposit or full advance payment may be required to guarantee room allocation during weekends and peak temple dates.'
      },
      {
        heading: 'GST & Taxes',
        body: 'Room rates shown are transparent and include applicable statutory government GST taxes where required.'
      }
    ]
  },
  rules: {
    key: 'rules',
    title: 'Guest House Rules',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Prohibited Items & Activities',
        body: 'Smoking, consumption of alcohol, non-vegetarian food, and illegal substances are STRICTLY PROHIBITED anywhere within Rajathadri Guest House premises.'
      },
      {
        heading: 'Quiet Hours',
        body: 'To ensure a peaceful rest for all pilgrims, quiet hours are observed between 10:00 PM and 6:00 AM.'
      },
      {
        heading: 'Visitor Policy',
        body: 'For guest security, outside visitors who are not registered in the guest ledger are not allowed inside guest rooms after 9:00 PM.'
      }
    ]
  },
  children: {
    key: 'children',
    title: 'Children Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Complimentary Stay for Young Children',
        body: 'Children up to 5 years old stay completely free of charge when using existing bedding.'
      },
      {
        heading: 'Extra Bed / Mattress',
        body: 'For children above 5 years or extra adults, an additional floor mattress and linen set can be provided for ₹250 per night.'
      }
    ]
  },
  group: {
    key: 'group',
    title: 'Group Booking Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Pilgrim Groups & Tour Buses',
        body: 'We cater specially to pilgrim groups, temple committees, and tour operators with our 5+ Bed AC & Non-AC Group Halls capable of hosting 10 to 50+ guests simultaneously.'
      },
      {
        heading: 'Bus & Vehicle Parking',
        body: 'Free spacious parking with dedicated bays is available for tourist buses, tempo travellers, and private cars with 24x7 security monitoring.'
      },
      {
        heading: 'Group Discount Rates',
        body: 'Special discounted group rates are available for bookings of 3 or more rooms / group halls. Contact +91 74776 93209 for customized quotes.'
      }
    ]
  },
  disclaimer: {
    key: 'disclaimer',
    title: 'Disclaimer',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Independent Guest House',
        body: 'Rajathadri Guest House is a premier privately operated accommodation service located near Shri Kshetra Dharmasthala Temple. While we serve temple pilgrims with utmost dedication, we are an independent lodging establishment committed to quality hospitality.'
      },
      {
        heading: 'Information Accuracy',
        body: 'While we ensure all room details, amenities, and tariff info on this website are up to date, prices may vary during peak religious festival dates.'
      }
    ]
  },
  cookies: {
    key: 'cookies',
    title: 'Cookies Policy',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Essential Cookies Only',
        body: 'Our website uses minimal functional cookies strictly necessary to remember your room selection, search filters, and session preferences.'
      },
      {
        heading: 'No Tracking Cookies',
        body: 'We do not sell user data to advertising networks or use intrusive cross-site tracking scripts.'
      }
    ]
  },
  accessibility: {
    key: 'accessibility',
    title: 'Accessibility Statement',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Pilgrim Accessibility',
        body: 'Rajathadri Guest House features ground-floor rooms, gentle ramp access, wide entrance doorways, and accessible bathroom options suitable for senior citizens and differently-abled pilgrims.'
      },
      {
        heading: 'Website Accessibility',
        body: 'This website is built in compliance with WCAG 2.1 AA standards featuring high color contrast ratios, screen reader compatible navigation, and keyboard-friendly controls.'
      }
    ]
  },
  sitemap: {
    key: 'sitemap',
    title: 'Website Sitemap',
    lastUpdated: 'July 2026',
    sections: [
      {
        heading: 'Main Navigation Pages',
        body: 'Home | Rooms & Tariffs | Photo Gallery | Guest Facilities | Nearby Temple Guide | About Us | FAQ | Contact & Location'
      },
      {
        heading: 'Room Categories',
        body: '2 Bed Non-AC Room | 2 Bed AC Room | 3 Bed Non-AC Room | 3 Bed AC Room | 4 Bed Non-AC Room | 4 Bed AC Room | 5+ Bed Group Hall Non-AC | 5+ Bed Group Hall AC'
      },
      {
        heading: 'Legal & Policy Pages',
        body: 'Privacy Policy | Terms & Conditions | Refund & Cancellation | Booking Policy | Payment Policy | Guest House Rules | Children Policy | Group Policy | Disclaimer | Cookies Policy | Accessibility Statement'
      }
    ]
  }
};
