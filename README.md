# Delightful Patience Hair Studio

A modern, responsive hair salon website inspired by Blush and Blow London, built with Next.js, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Modern Design**: Beautiful, responsive design with pink and purple gradient theme inspired by Blush and Blow London
- **Complete Booking System**: Multi-step booking process with service selection, date/time picker, and client information
- **Admin Dashboard**: Full admin panel for managing bookings, viewing statistics, and updating booking status
- **Service Management**: Comprehensive hair service catalog with categories, pricing, and duration
- **Responsive Layout**: Mobile-friendly design that works on all devices
- **Professional UI**: Built with shadcn/ui components for a polished look
- **Contact Form**: Functional contact form with admin message management
- **Gallery**: Beautiful showcase of hair styles and transformations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Delightful_Patience
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
Delightful_Patience/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin dashboard
│   ├── book/              # Booking system
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── About.tsx         # About section
│   ├── Contact.tsx       # Contact section
│   ├── Footer.tsx        # Footer component
│   ├── Gallery.tsx       # Gallery section
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   └── Services.tsx      # Services section
├── lib/                  # Utility functions
│   ├── bookings.ts       # Booking management
│   ├── services.ts       # Service data
│   └── utils.ts          # Utility functions
├── types/                # TypeScript types
│   └── booking.ts        # Booking interfaces
└── hooks/                # Custom React hooks
    └── use-toast.ts      # Toast notifications
```

## 🎨 Design Features

- **Color Scheme**: Pink (#ec4899) and Purple (#9333ea) gradient theme
- **Typography**: Inter font family
- **Components**: shadcn/ui component library
- **Icons**: Lucide React icons
- **Animations**: Tailwind CSS animations and custom blob animations
- **Currency**: South African Rand (R)
- **Inspiration**: Blush and Blow London design aesthetic

## 📋 Services Offered

### Hair Services
- Women's Haircut & Style (60 min, R450)
- Men's Haircut & Style (45 min, R280)
- Kids Haircut (Under 12) (30 min, R180)
- Hair Trim (20 min, R120)
- Full Colour (120 min, R750)
- Highlights (90 min, R550)
- Balayage (150 min, R850)
- Root Touch-Up (60 min, R350)
- Hair Treatment (45 min, R250)
- Keratin Treatment (180 min, R1200)
- Hair Extensions (240 min, R1500)
- Blow Dry & Style (45 min, R200)
- Updo & Special Occasion (90 min, R400)

### Nail Services
- Manicure (45 min, R180)
- Gel Manicure (60 min, R250)
- Pedicure (60 min, R220)
- Gel Pedicure (75 min, R280)
- Nail Art (30 min, R150)

### Beauty Services
- Brows & Threading (30 min, R120)
- Spray Tan (45 min, R300)
- Make Up (60 min, R350)
- Massage (30 min, R200)
- Facial (60 min, R400)

### Bridal Services
- Bridal Hair (120 min, R800)
- Bridal Makeup (90 min, R600)
- Bridal Package (180 min, R1200)
- Bridesmaid Hair (60 min, R350)

### Skin Services
- Laser Hair Removal (45 min, R500)
- Skin Consultation (30 min, R100)
- Chemical Peel (60 min, R450)
- Microdermabrasion (45 min, R380)
- Hair & Scalp Consultation (30 min, R100)

## 🔧 Admin Features

- **Dashboard**: View booking statistics and revenue
- **Booking Management**: Update booking status, delete bookings
- **Search & Filter**: Find bookings by name, email, or service
- **Status Tracking**: Pending, Confirmed, Completed, Cancelled
- **Contact Messages**: Manage contact form submissions
- **Message Status**: Unread, Read, Replied

**Admin Access**: `/admin` (Password: `admin123`)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🛠️ Built With

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons
- **date-fns** - Date manipulation
- **React Hook Form** - Form handling

## 📞 Contact Information

**Delightful Patience Hair Studio**
- Address: 76 Main Road, Mowbray 7700, Cape Town
- Phone: (073) 769 7303
- Email: info@delightfulpatience.co.za
- Hours: Mon-Fri 9AM-6PM, Sat 9AM-4PM, Sun Closed

## 🚀 Deployment

The website can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any static hosting service

## 📄 License

This project is licensed under the MIT License.

---

**Enhancing natural beauty since 2016** 💖✨
