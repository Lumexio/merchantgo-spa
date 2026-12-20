// Plain-language legal pages. {email} is replaced with the support address.
export default {
  updated: 'Last updated: December 19, 2026',
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { h: 'Who is responsible', p: 'MerchantGo is the trade name of an individual (persona física) based in Ciudad Juárez, Chihuahua, Mexico, who is responsible for your personal data under Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP). Contact: {email}.' },
      { h: 'What we collect', p: 'For owner accounts: name, email, a hashed password and your plan. For your business: menu, staff names and roles, orders, payments recorded and Z-reports. Staff PINs are stored only as one-way hashes. This website records anonymous visit events with a random daily ID; no name, email, IP address or advertising cookies.' },
      { h: 'Why we use it', p: 'To run the point of sale you signed up for: sign-in, syncing your data between devices, reports, billing and password reset emails. We do not sell your data or use it for advertising.' },
      { h: 'Who helps us', p: 'Our servers (DigitalOcean) store your data. Stripe handles payments; we never see your full card number. Resend sends account emails. If you connect Mercado Pago, card amounts are sent to your Mercado Pago account and terminal, and we keep its access key encrypted. If you connect Google Drive on the Free plan, your catalog is stored in your own Drive.' },
      { h: 'Your rights', p: 'You can ask to access, correct or delete your data, or object to its use (ARCO rights), and you can export your catalog at any time from Settings. Write to {email} and we will answer within 20 business days.' },
      { h: 'How long we keep it', p: 'While your account is active. When you ask us to delete your account, we delete your data within 30 days, except what tax or accounting law requires us to keep. Nightly server backups are kept for a limited time and then overwritten.' },
      { h: 'Changes', p: 'If this policy changes in a way that matters, we will tell account owners by email before the change applies.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      { h: 'The service', p: 'MerchantGo is point-of-sale software for food and drink businesses: web, Windows, Linux and Android apps. By creating an account you accept these terms.' },
      { h: 'Your account', p: 'You are responsible for your account and for the staff you give access to with PINs. Keep your password and station code private and tell us at {email} if you think someone else is using them.' },
      { h: 'Plans and billing', p: 'The Free plan costs nothing. Paid plans are billed monthly through Stripe at the price shown when you subscribe. You can change or cancel your plan at any time from Manage subscription; a cancellation takes effect at the end of the paid month and past months are not refunded.' },
      { h: 'Your data', p: 'Your business data belongs to you. You can export your catalog at any time. We only use your data to provide the service, as described in the Privacy Policy.' },
      { h: 'Acceptable use', p: 'Do not use MerchantGo to break the law, to access other businesses’ data, or to overload or attack the service.' },
      { h: 'Availability', p: 'We work to keep MerchantGo running and back it up nightly, but we cannot promise it will never be interrupted. The desktop and Android apps keep working offline and sync when the connection returns.' },
      { h: 'Limits of liability', p: 'MerchantGo records sales; it is not a fiscal invoicing (CFDI) system. To the extent the law allows, our liability is limited to the amount you paid us in the last three months.' },
      { h: 'Law', p: 'These terms are governed by the laws of Mexico. We will tell account owners by email before material changes take effect.' },
    ],
  },
  contact: {
    title: 'Contact',
    body: 'Questions about MerchantGo, your account, billing or your data? Write to us and we will reply as soon as we can.',
  },
};
