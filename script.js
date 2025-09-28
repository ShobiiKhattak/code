import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// components/AdPreview.js
import React from 'react';
function AdPreview({ ad }) {
    if (!ad)
        return null;
    return (_jsxs("div", { className: "ad-preview", style: {
            border: '1px solid #ccc',
            padding: '15px',
            maxWidth: '400px',
            margin: 'auto',
            backgroundColor: '#fff'
        }, children: [ad.image && (_jsx("img", { src: ad.image, alt: "Ad Visual", style: { width: '100%', height: 'auto', marginBottom: '10px' } })), _jsx("h2", { style: { fontSize: '1.2em', margin: '0 0 10px' }, children: ad.headline }), _jsx("p", { style: { fontSize: '1em', margin: '0 0 10px' }, children: ad.description }), _jsx("button", { style: {
                    backgroundColor: '#007bff',
                    color: '#fff',
                    padding: '10px',
                    border: 'none',
                    cursor: 'pointer'
                }, children: ad.cta })] }));
}
export default AdPreview;
