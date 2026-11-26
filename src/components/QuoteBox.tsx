import { useEffect, useState } from "react";
import type { Quote, DummyQuote } from "../types/Quote";

/**
 * מציגה ציטוט השראה ממקור חיצוני.
 * מנהלת את מצבי הטעינה והשגיאות של בקשת ה-API.
 */
function QuoteBox() {
    const [quote, setQuote] = useState<Quote | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        /**
 * שולחת בקשה אסינכרונית לקבלת ציטוט מ-Quotable.
 * במקרה של כישלון פונה ל-DummyJSON כמקור חלופי.
 * מטפלת בשגיאות ומעדכנת את מצב הטעינה.
 */
        async function fetchQuote() {
            try {
                const response = await fetch(
                    "https://api.quotable.io/random",
                    { signal: AbortSignal.timeout(5000) }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch quote");
                }

                const data: Quote = await response.json();
                setQuote(data);
            } catch {
                try {
                    const response = await fetch(
                        "https://dummyjson.com/quotes/random"
                    );

                    if (!response.ok) {
                        throw new Error("Failed to fetch quote");
                    }

                    const data: DummyQuote = await response.json();

                    setQuote({
                        content: data.quote,
                        author: data.author
                    });
                } catch {
                    setError("Unable to load motivational quote.");
                }
            } finally {
                setLoading(false);
            }
        }

        fetchQuote();
    }, []);

    return (
        <div className="quote-box">
            <h3>Daily Motivation 🌸</h3>

            {loading && <p>Loading quote...</p>}

            {error && <p className="error">{error}</p>}

            {quote && (
                <>
                    <p>"{quote.content}"</p>
                    <span>- {quote.author}</span>
                </>
            )}
        </div>
    );
}

export default QuoteBox;