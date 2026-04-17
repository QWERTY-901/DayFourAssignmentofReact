import React, { useActionState, useOptimistic, useState } from 'react';
import { submitFeedbackAction } from '../actions/feedback';
import { SubmitButton } from './SubmitButton';

const FeedbackForm = () => {
    // Standard state for the "actual" confirmed feedback list
    const [feedbacks, setFeedbacks] = useState([]);

    // 1. useActionState handles the result of the form submission
    // It returns: [the state from the action, the trigger function]
    const [state, formAction] = useActionState(async (prevState, formData) => {
        // We wrap the action to update our local list on success
        const result = await submitFeedbackAction(prevState, formData);
        if (result.success) {
            setFeedbacks((prev) => [...prev, result.newEntry]);
        }
        return result;
    }, null);

    // 2. useOptimistic handles the "Fast-Forward" UI
    // It takes the real 'feedbacks' and adds a temporary one immediately
    const [optimisticFeedbacks, addOptimistic] = useOptimistic(
        feedbacks,
        (currentFeedbacks, newFeedback) => [
            ...currentFeedbacks,
            { ...newFeedback, isPending: true }
        ]
    );

    const handleSubmit = async (formData) => {
        const tempFeedback = {
            rating: formData.get("rating"),
            comment: formData.get("comment"),
            id: Date.now(),
        };

        // UI updates INSTANTLY
        addOptimistic(tempFeedback);

        // Then we trigger the actual server call
        await formAction(formData);
    };

    return (
        <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
            <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <select name="rating" style={{ padding: '10px' }}>
                    <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                    <option value="4">⭐⭐⭐⭐ (Good)</option>
                    <option value="3">⭐⭐⭐ (Average)</option>
                </select>

                <textarea
                    name="comment"
                    placeholder="What can we do better?"
                    required
                    style={{ padding: '10px', height: '100px' }}
                />

                <SubmitButton />

                {state?.error && <p style={{ color: 'red' }}>{state.error}</p>}
                {state?.success && <p style={{ color: 'green' }}>{state.message}</p>}
            </form>

            <hr style={{ margin: '30px 0' }} />

            <h3>Community Feedback</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {optimisticFeedbacks.map((fb) => (
                    <li
                        key={fb.id}
                        style={{
                            padding: '10px',
                            borderBottom: '1px solid #eee',
                            opacity: fb.isPending ? 0.5 : 1 // Faded look while "sending"
                        }}
                    >
                        <strong>{fb.rating} Stars:</strong> {fb.comment}
                        {fb.isPending && <em style={{ fontSize: '0.8rem', marginLeft: '10px' }}>(Sending...)</em>}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FeedbackForm;