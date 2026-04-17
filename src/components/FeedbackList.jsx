import React from 'react';

const FeedbackList = ({ feedbacks }) => {
    return (
        <ul style={{ listStyle: 'none', padding: 0 }}>
            {feedbacks.map((fb) => (
                <li
                    key={fb.id}
                    style={{
                        padding: '15px',
                        borderBottom: '1px solid #ddd',
                        opacity: fb.isPending ? 0.5 : 1 // The "Optimistic" look
                    }}
                >
                    <strong>{fb.rating} Stars:</strong> {fb.comment}
                    {fb.isPending && <small style={{ color: '#888' }}> (Sending...)</small>}
                </li>
            ))}
        </ul>
    );
};

export default FeedbackList;