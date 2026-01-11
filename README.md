# 📦 Logistics Booking App (Porter-style)

🔗 **Live Demo:** https://lets-shyp.vercel.app/

A modern, multi-step logistics booking web app inspired by Porter.  
Users can select a vehicle, enter pickup & drop locations, add package details, view pricing, and complete a booking — all in a smooth guided flow.

---

## 🚀 Features

- City selection with modal  
- Vehicle selection (Bike / Truck)  
- Pickup & drop input  
- Package weight & category  
- Smart vehicle suggestions  
- Live price & order summary  
- Editable steps  
- Checkout flow  
- Booking confirmation with reference ID  

---

## 🧭 Booking Flow

Select Vehicle
↓
Pickup & Drop
↓
Package Details
↓
Price & Summary
↓
Checkout
↓
Booking Confirmation


---

## 🛠 Tech Stack

- React  
- React Router  
- Context API  
- Tailwind CSS  

---

## 📂 Key Components

- `Booking.jsx` – Main page  
- `BookingFlow.jsx` – Handles booking steps  
- `LocationSelector.jsx` – Pickup & drop  
- `PackageDetails.jsx` – Weight & category  
- `PriceSummary.jsx` – Fare breakdown  
- `Checkout.jsx` – User details  
- `BookingConfirmation.jsx` – Success screen  

---

## 🧪 Mocked Data

Distance, pricing, and booking IDs are mocked.  
Designed to be easily connected to APIs like Google Maps, payments, and backend services.

---

## ▶ Run Locally

```bash
npm install
npm run dev
