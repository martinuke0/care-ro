# CareRO - Home Care Matching for Elderly in Romania

Addresses the severe shortage of formal home care services for the rapidly aging population in Romania.

## The Problem
- Only 0.23% of elderly receive state-funded home care.
- ~4.1 million people 65+, many living alone or with family abroad.
- Families struggle to find reliable caregivers. Informal care is overloaded.
- Caregivers lack structured way to find clients.

## Solution
Platform that connects families (including diaspora) with verified local caregivers. Simple booking, reviews, recurring visits. Families get peace of mind. Caregivers get steady work.

## Profit Model
- Commission 12-18% per booking or monthly subscription for families
- Caregiver verification fee or premium profile: 50-100 RON
- Average visit package 150-400 RON → solid margin
- High lifetime value from recurring care needs

## Action Plan - How to Start
1. **Week 1-2**: Interview 15 caregivers and 10 families in one city (Bucharest, Cluj or rural focus).
2. **Week 3**: Onboard 10-15 caregivers manually. Offer first 10 families free matching.
3. **Launch**: Use the app for scheduling and communication.
4. **Grow**: Partner with local social services, doctors, or diaspora groups on Facebook.
5. **Scale**: Add background checks, insurance info, payment processing.

## Tech Stack (Clean & Deployable)
- Next.js frontend + API
- Supabase for database, auth, realtime
- Easy deploy on Vercel
- Mobile-friendly from day one

## Architecture
Simple, modular, reusable.

```
app/
  page.tsx                 # Search caregivers
  caregivers/[id]/page.tsx # Profile + book
  family/dashboard/
lib/
  db.ts
components/
  CaregiverCard.tsx
  BookingModal.tsx
```

## Deploy
`npm install && npm run dev`

Then connect Supabase and go live.

Practical tool that solves a painful real problem. Start small, profit while helping people.
