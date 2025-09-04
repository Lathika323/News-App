import React, { useEffect, useState } from 'react';
import { Badge } from 'react-bootstrap';
import NewsList from './NewsList';

const News = ({ categories }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;
    
    fetch(url)
      .then(res => res.json())
      .then(data => setArticles(data.articles || []))
      .catch(err => console.error("Error fetching:", err));
  }, [categories]);

  return (
    <div>
      <h3 className="text-center mt-3">
        Latest <Badge bg="success">News</Badge>
      </h3>

      <div className="d-flex flex-wrap justify-content-center">
        {articles.length > 0 ? (
          articles.map((news, index) => (
            <NewsList
              key={index}
              title={news.title}
              description={news.description}
              src={news.urlToImage}
              url={news.url}
            />
          ))
        ) : (
          <p className="text-center mt-4">No news available for this category.</p>
        )}
      </div>
    </div>
  );
};

export default News;
