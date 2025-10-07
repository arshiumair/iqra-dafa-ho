# Smart Health - Healthcare Appointment System

A modern, cloud-powered healthcare appointment system built with React, Tailwind CSS, and React Router.

## 🚀 Features

- **Patient Management**: Registration, login, and appointment booking
- **Doctor Dashboard**: Appointment management and availability settings
- **Responsive Design**: Clean, modern UI that works on all devices
- **Real-time Updates**: Dynamic appointment status management
- **Secure Authentication**: JWT-based authentication system (ready for backend integration)

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-health
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Demo Credentials

### Patient Login
- **Email**: patient@example.com
- **Password**: password

### Doctor Login
- **Email**: doctor@example.com
- **Password**: password

## 📱 Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Landing page with login options |
| Patient Login | `/patient/login` | Patient authentication |
| Patient Signup | `/patient/signup` | New patient registration |
| Patient Dashboard | `/patient/dashboard` | View doctors, book appointments |
| Doctor Login | `/doctor/login` | Doctor authentication |
| Doctor Dashboard | `/doctor/dashboard` | Manage appointments and availability |

## 🧩 User Flow

1. **Homepage**: Users can choose to login as patient or doctor
2. **Patient Flow**: Sign up → Login → Dashboard → Book appointments
3. **Doctor Flow**: Login → Dashboard → Manage appointments and availability

## 🎨 Design Features

- **Modern UI**: Clean, professional healthcare-focused design
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Consistent**: Unified design system with Tailwind CSS

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── pages/
│   ├── auth/
│   │   ├── PatientLogin.jsx
│   │   ├── PatientSignup.jsx
│   │   └── DoctorLogin.jsx
│   ├── dashboard/
│   │   ├── PatientDashboard.jsx
│   │   └── DoctorDashboard.jsx
│   └── Homepage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Future Enhancements

- Backend API integration with Node.js/Express
- Database integration (MongoDB/Firebase)
- Real-time notifications
- Payment integration
- Video consultation features
- Mobile app development

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

**Smart Health** - Making healthcare accessible and convenient for everyone.
