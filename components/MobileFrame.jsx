export default function MobileFrame({ children }) {
  return (
    <div className="min-h-screen bg-black flex justify-center w-full">
      <div className="w-full max-w-md bg-background min-h-screen relative shadow-2xl overflow-x-hidden overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
