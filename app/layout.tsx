import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Varshan K | AI Engineer',
  description: 'Varshan K is an aspiring AI Engineer focused on LLM applications, retrieval-augmented generation, AI agents and applied machine learning.',
  keywords: ['Varshan K','AI Engineer','LLM Applications','RAG','AI Agents','Generative AI','Python','Machine Learning','FastAPI'],
  authors: [{ name: 'Varshan K' }],
  openGraph: { title: 'Varshan K | AI Engineer', description: 'Building practical AI applications, retrieval systems and agentic workflows.', type: 'website', locale: 'en_IN', url: 'https://varshan-portfolio.vercel.app' },
  twitter: { card: 'summary_large_image', title: 'Varshan K | AI Engineer', description: 'Building practical AI applications, retrieval systems and agentic workflows.' },
  robots: { index: true, follow: true },
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
