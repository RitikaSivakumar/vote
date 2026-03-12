# **App Name**: VoterTrust

## Core Features:

- Citizen & Eligibility Management: Allows registration of new citizens with personal details, automatic age tracking, and system-generated unique Citizen IDs. Determines voting eligibility upon reaching 18 years and assigns a unique Voter ID, linking it to the Citizen ID in the database.
- Voter Authentication & Login: Secure login for eligible voters using their assigned Voter ID. Includes a One-Time Password (OTP) verification step sent to the registered mobile number (displayed on-screen for prototype purposes).
- Election Ballot & Submission: Presents a clear ballot with candidate options. Allows voters to securely cast a single vote for their chosen candidate. Records Voter ID, Candidate ID, and timestamp in the database.
- Vote Lock Mechanism: Implements a 'vote lock' status change in the database immediately after a vote is cast, preventing any further voting attempts by the same voter.
- Admin Dashboard & Reporting: Provides an administrative interface to oversee election progress, display aggregate data (total citizens, eligible voters, votes cast), and show voting results for candidates.
- AI Fraud Analysis Tool: An AI tool that processes registration and voting logs to identify unusual patterns or potential duplicate registration attempts and voting anomalies, flagging them for administrator review to enhance fraud detection.

## Style Guidelines:

- Primary color: A balanced and professional medium blue (#5788B8), symbolizing trust, security, and stability in the voting process. This hue has an HSL value of approximately 210, 40%, 45%.
- Background color: A very light, almost white blue (#E7F0F5), providing a clean and transparent canvas for the application. This hue has an HSL value of approximately 210, 15%, 95%.
- Accent color: A vibrant aqua-cyan (#4DD9D9), creating visual interest and highlighting interactive elements. This hue has an HSL value of approximately 180, 70%, 60%.
- Body and headline font: 'Inter' (sans-serif) for its modern, clear, and objective aesthetic, ensuring high readability for crucial voting information and interface elements.
- Use clean, contemporary outline-style icons with a focus on security, identity, and process flow. Icons should be easily understandable and contribute to a sense of clarity and reliability.
- Employ a structured, grid-based layout to organize information logically and enhance navigability. Ensure generous whitespace to prevent visual clutter and maintain focus, particularly during the sensitive voting process.
- Incorporate subtle and smooth transition animations for feedback on successful actions, such as form submissions, OTP verification, and vote casting. Animations should be unobtrusive, reinforcing the secure and calm nature of the application.