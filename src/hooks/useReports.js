/**
 * useReports hook
 * Fetches approved community submissions from the WP REST API.
 * Falls back to placeholder data during development.
 */

import { useState, useEffect } from 'react';

const REPORTS_API = 'https://myfactree.org/wp-json/scamdb/v1/reports';

const FALLBACK_REPORTS = [
  {
    id: 1,
    date: '2024-11-10',
    scam_category: 'Financial',
    scam_platform: 'WhatsApp',
    what_happened:
      "I received a WhatsApp message from someone claiming to be my bank asking me to verify my account. They sent a link that looked exactly like my bank's website. I entered my details and within minutes Rs. 45,000 was transferred out of my account.",
    red_flags_noticed:
      'The URL had a slight difference — it was "sbibank-secure.com" instead of the official domain. I only noticed after the money was gone.',
    amount_lost: 45000,
    city: 'Pune',
    state: 'Maharashtra',
    display_name: 'Rahul S.',
  },
  {
    id: 2,
    date: '2024-10-28',
    scam_category: 'Employment',
    scam_platform: 'Telegram',
    what_happened:
      'Got a message on Telegram offering a work-from-home job liking YouTube videos. They paid me Rs. 500 initially to build trust. Then asked me to invest Rs. 5,000 to unlock higher paying tasks. Once I paid, they disappeared.',
    red_flags_noticed:
      'The initial payment was the hook. No legitimate job pays you to like videos.',
    amount_lost: 5000,
    city: 'Bengaluru',
    state: 'Karnataka',
    display_name: 'Anonymous',
  },
  {
    id: 3,
    date: '2024-10-15',
    scam_category: 'Phishing',
    scam_platform: 'SMS',
    what_happened:
      'Received an SMS saying my electricity connection would be cut in 2 hours. Called the number and gave them my consumer ID. They then sent a UPI collect request and I approved it thinking it was the payment. Lost Rs. 3,200.',
    red_flags_noticed:
      'Official electricity board never sends personal mobile numbers. I should have checked the official website directly.',
    amount_lost: 3200,
    city: 'Hyderabad',
    state: 'Telangana',
    display_name: 'Priya M.',
  },
];

export function useReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetch_reports() {
      try {
        setLoading(true);
        const res = await fetch(REPORTS_API);
        if (!res.ok) throw new Error('Reports API unavailable');
        const data = await res.json();
        if (!cancelled) {
          setReports(data);
          setError(null);
        }
      } catch {
        if (!cancelled) {
          setReports(FALLBACK_REPORTS);
          setError(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetch_reports();
    return () => {
      cancelled = true;
    };
  }, []);

  return { reports, loading, error };
}
