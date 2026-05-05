import type { SearchResult } from '../../features/search/search.utils';

type SearchResultItemProps = {
  result: SearchResult;
};

export function SearchResultItem({ result }: SearchResultItemProps) {
  return (
    <span className="search-result-inline">
      <strong>{result.title}</strong>
      <small>{result.subtitle}</small>
    </span>
  );
}
