import React from 'react';
import { Container, Typography } from '@mui/material';

const Home: React.FC = () => {
    return (
        <Container>
            <Typography variant="h4" component="h1" gutterBottom>
                Welcome to the Home Page
            </Typography>
            <Typography variant="body1">
                This is the home page of the application. Here you can find various information and links to other sections.
            </Typography>
        </Container>
    );
};

export default Home;