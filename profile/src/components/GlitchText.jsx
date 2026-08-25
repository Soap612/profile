import React from 'react';

const GlitchText = ({ text, className = "" }) => {
    return (
        <span className={`inline-block font-bold tracking-tight ${className}`}>
            {text}
        </span>
    );
};

export default GlitchText;
