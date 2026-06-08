import { ArticleApproval } from './components/ArticleApproval.js';
import CommentBox from './components/CommentBox.js';

export default function App() {
  const article = { title: 'Breaking News', author: 'Jane Doe' };

  return (
    <div>
      <h1>Testing Demo</h1>
      <ArticleApproval article={article} />
      <hr />
      <CommentBox onPost={(msg) => alert(msg)} />
    </div>
  );
}
