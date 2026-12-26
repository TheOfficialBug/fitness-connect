# Security

Please don't open a public issue for a security problem. Use **Report a vulnerability** under this repository's
Security tab, and leave out real health data.

What the server does today: checks each token's signature, issuer, audience and expiry; accepts only private-key
signatures; separates read and write permission; limits requests per person; and scopes every query to one person.
