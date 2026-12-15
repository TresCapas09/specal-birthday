// Preview wrapper: renders the standalone static site (public/birthday-site/index.html).
// The same folder can be opened directly in a browser or deployed alone to Vercel.
export default function App() {
  return (
    <iframe
      src={`${import.meta.env.BASE_URL}birthday-site/index.html`}
      title="Happy Birthday, Zia Chloe"
      allow="microphone; autoplay"
      className="fixed inset-0 block h-full w-full border-0"
    />
  )
}
