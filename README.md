# Ellty - Page Selection Component

A modern, React component built with TypeScript and Tailwind CSS v4 for page selection functionality.

## 🛠️ Tech Stack

- **React 19** - Latest React version with TypeScript
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern utility-first CSS framework
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting for quality assurance

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

## 🎨 Design System

### Custom Colors (Tailwind CSS v4)

The project uses a professional color system with CSS variables:

```css
--color-primary: #1F2128
--color-btn-primary: #FFCE22
--color-btn-primary-hover: #E5B91F
--color-gray-main: #CDCDCD
--color-gray-primary: #EEEEEE
--color-muted: #F5F5F5
```

### Component Architecture

#### `Card` Component

- Wrapper component with rounded corners and shadow
- Accepts `className` for custom styling
- Uses `border-gray-primary` for subtle borders

#### `Button` Component

- Primary action button with hover states
- Full-width by default for consistent layout
- Professional yellow theme color

#### `Checkbox` Component

- Custom styled checkbox with SVG checkmark
- Supports indeterminate state for master checkbox
- Separate `className` (inner box) and `containerClassName` (wrapper) props

#### `HeaderContainer` Component

- Combines title and master checkbox
- Handles all checkbox states (checked, indeterminate)
- Accessible with proper ARIA labels

#### `PageItem` Component

- Individual page selection item
- Clean layout with page number and checkbox
- Consistent spacing and typography

#### `Divider` Component

- Subtle separator between sections
- Customizable with `className` prop

## 📋 Component Props

### Card

```typescript
interface CardProps {
  children: ReactNode
  className?: string
}
```

### Button

```typescript
// Extends standard HTML button attributes
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
```

### Checkbox

```typescript
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  indeterminate?: boolean
  containerClassName?: string  // For outer wrapper styling
}
```

### HeaderContainer

```typescript
interface HeaderContainerProps {
  title: string
  checked: boolean
  indeterminate?: boolean
  onChange: () => void
  ariaLabel: string
  className?: string
}
```

### PageItem

```typescript
interface PageItemProps {
  pageNumber: number
  checked: boolean
  onChange: () => void
  className?: string
}
```

### Divider

```typescript
interface DividerProps {
  className?: string
}
```

## 🎯 Usage Example

```tsx
import Home from './components/Home'

function App() {
  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <Home />
    </div>
  )
}
```

The `Home` component demonstrates the complete page selection functionality with:

- Master checkbox that controls all pages
- Individual page checkboxes
- Real-time state management
- Professional UI with proper spacing and transitions

## 🎨 Styling Features

### Responsive Spacing

- Consistent padding and margins throughout
- Proper gap utilities for modern layouts
- Flexible container classes

### Interactive States

- Hover effects on buttons and checkboxes
- Focus rings for accessibility
- Disabled states with opacity

### Professional Typography

- Clean, readable font sizing
- Proper text colors and contrast
- Consistent line heights

## 🔧 Development Notes

### Code Quality

- **ESLint**: Configured for TypeScript and React best practices
- **TypeScript**: Strict mode enabled for type safety
- **Component Structure**: Small, focused components under 300 lines
- **Props Interface**: Clean, well-defined TypeScript interfaces

### Performance

- **Tree Shaking**: Only used components are bundled
- **CSS Optimization**: Tailwind CSS v4 with minimal unused styles
- **Build Optimization**: Vite's fast build process

### Accessibility

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper HTML structure

## 📁 Project Structure

```text
src/
├── components/
│   ├── ui/           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Divider.tsx
│   │   ├── HeaderContainer.tsx
│   │   └── PageItem.tsx
│   └── Home.tsx      # Main page selection component
├── App.tsx           # Root application component
├── index.css         # Tailwind CSS v4 configuration
└── main.tsx          # Application entry point
```

## 🚀 Deployment

The project is configured for easy deployment to Vercel:

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Built with ❤️ using React 19, TypeScript, and Tailwind CSS v4**