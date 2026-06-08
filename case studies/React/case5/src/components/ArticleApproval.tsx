import { ArticleCard } from './ArticleCard.js';
import { useApproval } from '../hooks/useApproval.js';

interface Props {
  article: {
    title: string;
    author: string;
  };
}

export function ArticleApproval({ article }: Props) {
  const { approved, approve } = useApproval();

  return (
    <div>
      <ArticleCard
        title={article.title}
        author={article.author}
        onApprove={approve}
      />
      {approved && <span>Approved!</span>}
    </div>
  );
}
