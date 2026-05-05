import type { LoreEntry } from '../../types/lore';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

type LoreArticleProps = {
  entry: LoreEntry;
};

export function LoreArticle({ entry }: LoreArticleProps) {
  return (
    <article className="article-layout">
      <header className="article-header">
        <div className="badge-row">
          <Badge tone="green">{entry.category}</Badge>
          <Badge tone={entry.spoilerLevel === 'High' ? 'danger' : entry.spoilerLevel === 'Medium' ? 'gold' : 'blue'}>
            {`${entry.spoilerLevel} spoilers`}
          </Badge>
        </div>
        <h2>{entry.title}</h2>
        <p>{entry.summary}</p>
      </header>

      <Card>
        <h3>Key Points</h3>
        <ul className="key-list">
          {entry.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3>Sources</h3>
        <div className="source-list">
          {entry.sourceUrls.map((sourceUrl) => (
            <a key={sourceUrl} href={sourceUrl} target="_blank" rel="noreferrer">
              {sourceUrl}
            </a>
          ))}
        </div>
      </Card>
    </article>
  );
}
