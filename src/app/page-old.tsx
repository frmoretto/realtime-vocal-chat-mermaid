import { redirect } from 'next/navigation';

// Redirect root to English locale
export default function RootPage() {
  redirect('/en');
}
