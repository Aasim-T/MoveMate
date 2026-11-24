import '@fontsource-variable/inter';
import './globals.css';

export const metadata = {
  title: 'MoveMate AI',
  description: 'A sample city companion for settling into Chennai.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
