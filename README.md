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

## ⚠️ Edge Cases & Limitations

### 🔹 Edge Cases Handled
- User cannot proceed without entering pickup & drop locations  
- Package weight must be greater than 0  
- Bike cannot carry more than 20kg  
- Truck cannot carry more than 100kg  
- Automatic vehicle suggestion:
  - If weight > 20kg → suggest switching to Truck  
  - If weight ≤ 20kg → suggest switching to Bike  
- Switching vehicles resets the booking flow correctly  
- User can edit pickup, drop, or package details from the summary screen  

---

### 🔹 Known Limitations
- Distance is currently mocked (no real map or GPS integration)  
- Pricing is based on fixed mock values  
- No real payment gateway (checkout is simulated)  
- No user authentication  
- No driver tracking or ETA  

---

## 🧪 Mocked Data

Distance, pricing, and booking IDs are mocked.  
Designed to be easily connected to APIs like Google Maps, payments, and backend services.

---

## ▶ Run Locally

```bash
npm install
npm run dev
