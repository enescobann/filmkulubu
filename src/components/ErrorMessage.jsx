import React from 'react';
export const ErrorMessage = ({ message, onRetry }) => (
<div className="error-message">
<p>{message}</p>
<button onClick={onRetry}>Tekrar Dene</button>
</div>
);
export default ErrorMessage;