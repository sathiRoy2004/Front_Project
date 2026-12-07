import React from 'react';
import { parseArticleBlocks, parseInlineTokens } from '../utils/markdownLite';

const renderInline = (text) => {
  const tokens = parseInlineTokens(text);
  return tokens.map((token, idx) => {
    if (token.type === 'bold') return <strong key={idx}>{token.value}</strong>;
    if (token.type === 'italic') return <em key={idx}>{token.value}</em>;
    if (token.type === 'code') return <code key={idx} className="inline-code">{token.value}</code>;
    return <React.Fragment key={idx}>{token.value}</React.Fragment>;
  });
};

const ArticleRenderer = ({ content }) => {
  const blocks = parseArticleBlocks(content);

  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 1 || block.level === 2) {
            return (
              <h2 key={index} id={block.id} className="article-h2">
                {renderInline(block.text)}
              </h2>
            );
          }
          return (
            <h3 key={index} id={block.id} className="article-h3">
              {renderInline(block.text)}
            </h3>
          );
        }

        if (block.type === 'blockquote') {
          return (
            <blockquote key={index} className="article-quote">
              {renderInline(block.text)}
            </blockquote>
          );
        }

        if (block.type === 'list') {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <ListTag key={index} className="article-list">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx}>{renderInline(item)}</li>
              ))}
            </ListTag>
          );
        }

        return (
          <p key={index} className="article-paragraph">
            {renderInline(block.text)}
          </p>
        );
      })}
    </>
  );
};

export default ArticleRenderer;
