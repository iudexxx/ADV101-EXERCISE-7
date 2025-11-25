import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export const metadata = {
  title: 'MealPlanner - Recipe Sharing App',
  description: 'Share and plan your meals with the community',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}