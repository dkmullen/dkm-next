import { QUOTE_API_URL } from '@/lib/config';

type QuoteItem = {
  quote: string;
  speaker: string;
  source?: string;
};

type QuoteResponse = { Item?: QuoteItem };

async function fetchQuote(): Promise<QuoteItem | null> {
  try {
    const response = await fetch(QUOTE_API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) throw new Error(`Quote API responded ${response.status}`);

    const data = (await response.json()) as QuoteResponse;
    return data.Item?.quote ? data.Item : null;
  } catch (error) {
    // During static prerendering Next cancels pending fetches on purpose.
    // Let that propagate so the Suspense fallback is used instead.
    if (error instanceof Error && 'digest' in error && error.digest === 'HANGING_PROMISE_REJECTION') {
      throw error;
    }
    console.error('Random quote failed:', error);
    return null;
  }
}

/**
 * Fetches a random quote on the server for every request, so the quote is
 * never injected with innerHTML on the client.
 */
export default async function RandomQuote() {
  const item = await fetchQuote();

  if (!item) {
    return <div id="random-quote">Unable to retrieve a quote right now.</div>;
  }

  return (
    <div id="random-quote">
      <p>{item.quote}</p>
      <p>
        <strong>
          {item.speaker}
          {item.source ? ` - ${item.source}` : ''}
        </strong>
      </p>
    </div>
  );
}
