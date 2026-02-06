import React, { useState } from 'react';

const ArticleItem = ({ article, onClickRemove }) => {
  const [isOpened, setIsOpened] = useState(false); // Жеке күй (Local state) [cite: 138]

  return (
    <li>
      <a href={`#${article.id}`} onClick={() => setIsOpened(!isOpened)}>
        {article.title}
      </a>
      <button onClick={() => onClickRemove(article.id)}>x</button>
      {isOpened && <p>{article.summary}</p>} {/* Шартты түрде көрсету [cite: 140] */}
    </li>
  );
};
export default ArticleItem;
