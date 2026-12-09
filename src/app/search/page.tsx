import type { Metadata } from 'next';
import { SearchApp } from '@/components/SearchApp';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search symptoms, knowledge, practical guides, benefits and glossary terms.',
};

export default function SearchPage() {
  return (
    <div className="wrap page-header">
      <h1>Search</h1>
      <SearchApp />
    </div>
  );
}
