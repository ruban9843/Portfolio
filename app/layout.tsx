import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ruban M — Software & Generative AI Engineer',
  description:
    'Portfolio of Ruban M, Software Engineer specializing in full-stack applications, Generative AI, RAG pipelines, NL2SQL, and agentic AI workflows.',
  openGraph: {
    title: 'Ruban M — Software & Generative AI Engineer',
    description:
      'Portfolio of Ruban M, Software Engineer specializing in full-stack applications, Generative AI, RAG pipelines, NL2SQL, and agentic AI workflows.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ruban M — Software & Generative AI Engineer',
    description:
      'Portfolio of Ruban M, Software Engineer specializing in full-stack applications, Generative AI, RAG pipelines, NL2SQL, and agentic AI workflows.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className="bg-black text-white antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
