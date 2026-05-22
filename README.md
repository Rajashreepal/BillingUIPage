# Billing Review App

A modern, responsive React application for reviewing billing information and processing payments. Built with React 18 and featuring a clean, professional UI design.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Billing Form**: Complete billing information collection with validation
- **Order Summary**: Dynamic pricing calculation with coupons and wallet integration
- **Modern UI**: Clean, professional interface with Inter font family
- **Accessibility**: WCAG compliant with proper semantic HTML

## Screenshots

### Desktop View
The application features a two-column layout on desktop with the billing form on the left and order summary on the right.

### Mobile View
On mobile devices, the layout stacks vertically with the order summary appearing first for better user experience.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd billing-review-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode. The page will reload if you make edits.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Project Structure

```
src/
├── BillingReviewPage.jsx    # Main component with billing form and order summary
├── index.js                 # Application entry point
public/
├── index.html              # HTML template
├── favicon.ico             # Application icon
package.json                # Project dependencies and scripts
```

## Components

### BillingReviewPage
The main component that includes:
- **TopBar**: Navigation header with search and user actions
- **BillingForm**: Form for collecting billing information
- **OrderSummary**: Dynamic pricing summary with coupons and payment options

### Custom Hooks
- **useResponsive**: Handles responsive design breakpoints and screen size detection

## Styling

The application uses inline styles with a comprehensive design system including:
- Responsive breakpoints (mobile: <768px, tablet: 768-1024px, desktop: >1024px)
- Consistent color palette
- Typography scale using Inter font family
- Hover states and transitions

## Features in Detail

### Billing Information Form
- Company name and email (required)
- GST and PAN numbers (optional)
- Complete address information
- State and city selection dropdowns
- Form validation and error handling

### Order Summary
- Plan selection display
- Wallet balance integration
- Coupon code application
- Dynamic pricing calculations
- Tax calculations (18% GST)
- Total amount display

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Optimized touch targets for mobile
- Condensed UI elements on smaller screens

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

