import React from 'react';
import { Container, Typography } from '@mui/material';

const Footer: React.FC = () => {
    return (
        <Container component="footer" style={{ marginTop: '20px', padding: '10px 0' }}>
            <Typography variant="body2" color="textSecondary" align="center">
                © {new Date().getFullYear()} Your Company Name. All rights reserved.
            </Typography>
        </Container>
    );
};

export default Footer;