# Patient Registration Frontend

A modern React + TypeScript frontend application for patient registration management, built with Vite and styled with CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/clariursini/patient-registration-frontend.git
   cd patient-registration-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:5173](http://localhost:5173)

## 🏗️ Development Setup

### Backend Integration
This frontend is designed to work with the patient registration API backend:

- **Backend Repository:** [https://github.com/clariursini/patient-registration-api](https://github.com/clariursini/patient-registration-api)
- **API Base URL:** `http://localhost:3000`
- **CORS Configuration:** Enabled for `http://localhost:5173/`

### Running Both Services
For full functionality, run both the frontend and backend simultaneously:

1. **Start the backend API:**
   ```bash
   # In the backend repository
   rails server
   # Backend runs on http://localhost:3000
   ```

2. **Start the frontend:**
   ```bash
   # In this repository
   npm run dev
   # Frontend runs on http://localhost:5173
   ```

## 📋 Features

- **Patient Registration:** Add new patients with comprehensive form validation
- **Patient Management:** View all registered patients in a responsive grid layout
- **Patient Details:** Expandable patient cards with detailed information
- **Real-time Updates:** Automatic refresh after patient registration
- **Error Handling:** User-friendly error messages and loading states
- **Responsive Design:** Mobile-first approach with modern UI/UX

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** CSS3 with modern features
- **State Management:** React Hooks (useState, useEffect)
- **HTTP Client:** Fetch API
- **Type Safety:** TypeScript with strict configuration

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Modal.tsx       # Modal dialog component
│   ├── PatientCard.tsx # Patient display card
│   └── PatientForm.tsx # Patient registration form
├── services/           # API service layer
│   └── api.ts         # Patient API endpoints
├── types/             # TypeScript type definitions
│   └── patient.ts     # Patient data types
├── hooks/             # Custom React hooks
├── App.tsx            # Main application component
└── main.tsx           # Application entry point
```

## 🔌 API Endpoints

The frontend communicates with the following backend endpoints:

- `GET /api/v1/patients` - Retrieve all patients
- `POST /api/v1/patients` - Create a new patient (multipart/form-data)
- `GET /api/v1/patients/:id` - Get a specific patient by ID

## 🎨 UI Components

### PatientForm
- Comprehensive form with validation
- File upload support for patient photos
- Real-time form validation
- Loading states during submission

### PatientCard
- Expandable/collapsible patient information
- Clean, modern card design
- Responsive layout

### Modal
- Success and error message display
- Accessible modal implementation
- Customizable message types

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### TypeScript Configuration
- Strict type checking enabled
- Verbatim module syntax for better tree-shaking
- Path mapping for clean imports

### Vite Configuration
- React plugin with SWC for fast compilation
- Hot module replacement (HMR)
- Optimized build configuration

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🎯 Key Features

1. **Form Validation:** Client-side validation with user-friendly error messages
2. **File Upload:** Support for patient photo uploads
3. **State Management:** Efficient state handling with React hooks
4. **Error Boundaries:** Graceful error handling throughout the app
5. **Loading States:** Visual feedback during API operations
6. **Accessibility:** ARIA labels and keyboard navigation support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the patient registration system. See the backend repository for complete licensing information.

## 🔗 Related Repositories

- **Backend API:** [patient-registration-api](https://github.com/clariursini/patient-registration-api)
- **API Documentation:** Available in the backend README

---

**Note:** Make sure the backend API is running on `http://localhost:3000` before starting the frontend development server for full functionality.
