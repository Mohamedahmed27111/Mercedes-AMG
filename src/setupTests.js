import '@testing-library/jest-dom';

// jsdom has no media queries.
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
