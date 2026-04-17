import { useFormStatus } from 'react-dom';

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            style={{
                padding: '10px 20px',
                backgroundColor: pending ? '#ccc' : '#6200ee',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: pending ? 'not-allowed' : 'pointer'
            }}
        >
            {pending ? "Saving..." : "Submit Feedback"}
        </button>
    );
}