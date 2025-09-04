import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from '../components/imageapp.jpeg';

const NewsList = ({ title, description, src, url }) => {
  return (
    <Card className='mb-3 d-inline-block mx-3 my-3 px-3 py-3' style={{ maxWidth: '345px' }}>
      <Card.Img 
        style={{ height: '200px', width: '300px', objectFit: 'cover' }}
        variant="top" 
        src={src ? src : myImage} 
      />
      <Card.Body>
        <Card.Title>{title ? title.slice(0, 50) : "No Title Available"}</Card.Title>
        <Card.Text>
          {description ? description.slice(0, 100) : "No description available."}
        </Card.Text>
        <Button variant="primary" href={url} target="_blank" rel="noopener noreferrer">
          Read More
        </Button>
      </Card.Body>
    </Card>
  );
};

export default NewsList;
