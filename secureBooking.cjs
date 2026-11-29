const fs = require('fs');

const path = 'app/booking-success/[id]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

const s1 = `  const [error, setError] = useState<string | null>(null);`;
const r1 = `  const [error, setError] = useState<string | null>(null);

  // Redirect to login if user is unauthenticated
  useEffect(() => {
    if (session === null) {
      router.push('/auth');
    }
  }, [session, router]);`;

const s2 = `        const bookingData = response.data;`;
const r2 = `        const bookingData = response.data;

        // Ensure the booking belongs to the current user (if logged in)
        if (session && session.user && (session.user as any).id !== bookingData.userId && (session.user as any)._id !== bookingData.userId) {
           setError('Unauthorized to view this booking');
           setLoading(false);
           return;
        }`;

content = content.replace(s1, r1).replace(s2, r2);
fs.writeFileSync(path, content, 'utf8');
console.log('Fixed booking access');
