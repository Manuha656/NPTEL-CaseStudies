import { useState } from 'react';

interface Props {
  onPost: (comment: string) => void;
}

export default function CommentBox({ onPost }: Props) {
  const [text, setText] = useState('');

  const handlePost = () => {
    onPost(text);
    setText(''); 
  };

  return (
    <div>
      <input
        placeholder="Write a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handlePost}>Post</button>
    </div>
  );
}
