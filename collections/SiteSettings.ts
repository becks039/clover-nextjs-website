import type { CollectionConfig } from 'payload'

export const SiteSettings: CollectionConfig = {
  slug: 'site-settings',


  admin: {
    useAsTitle: 'siteName',
  },

  fields: [
    // =========================
    // BRAND
    // =========================
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'CloverPay',
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Point of Sale Solutions',
    },

    // =========================
    // CONTACT
    // =========================
    {
      name: 'phone',
      type: 'text',
      required: true,
      defaultValue: '888-594-6450',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      defaultValue: 'info@cloverpay.org',
    },

    // =========================
    // HERO SECTION
    // =========================
    {
      name: 'hero',
      type: 'group',
      fields: [
        {
          name: 'badge',
          type: 'text',
          defaultValue: 'Modern POS solutions for growing businesses',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: 'Point-of-Sale',
        },
        {
          name: 'highlight',
          type: 'text',
          defaultValue: 'System',
        },
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Powerful, easy-to-use POS solutions designed for restaurants and retailers. Accept payments, manage your business and create better customer experiences — all from one place.',
        },
        {
          name: 'image',
          type: 'text',
          defaultValue:
            'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=90',
        },
      ],
    },

    // =========================
    // BENEFITS
    // =========================
    {
      name: 'benefits',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
        },
      ],
      defaultValue: [
        { text: '0% PROCESSING FEES' },
        { text: 'NO SETUP FEES' },
        { text: 'FREE CLOVER POS' },
      ],
    },

    // =========================
    // CONTACT CTA
    // =========================
    {
      name: 'contactCTA',
      type: 'group',
      fields: [
        {
          name: 'badge',
          type: 'text',
          defaultValue: "Let's get started",
        },
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Contact Us',
        },
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Ready to simplify your payments and run your business with confidence? Our team is here to help you find the right POS solution.',
        },
        {
          name: 'buttonText',
          type: 'text',
          defaultValue: 'Contact Us',
        },
      ],
    },

    // =========================
    // FOOTER
    // =========================
    {
      name: 'footer',
      type: 'group',
      fields: [
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Modern point-of-sale solutions for businesses.',
        },
        {
          name: 'copyright',
          type: 'text',
          defaultValue: 'CloverPay. All rights reserved.',
        },
      ],
    },
  ],
}