export function ConfirmationScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl text-center">
        <div className="mb-6">
          <svg
            className="w-20 h-20 mx-auto text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        
        <h1 className="font-heading text-3xl md:text-4xl mb-4">
          Vielen Dank für Ihre Anfrage!
        </h1>
        
        <div className="font-body text-base md:text-lg leading-relaxed space-y-4">
          <p>
            Ihre Behandlungsanfrage wurde erfolgreich an unser Spa-Team übermittelt.
          </p>
          <p>
            Wir werden Ihre Wünsche prüfen und uns in Kürze mit einer Terminbestätigung bei 
            Ihnen melden.
          </p>
          <p className="text-sm text-gray-600">
            Sie erhalten außerdem eine Bestätigungsmail an die von Ihnen angegebene E-Mail-Adresse.
          </p>
        </div>

        <div className="mt-8">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-black text-[#fcf8f2] font-button hover:opacity-90 transition-opacity"
          >
            Zurück zur Startseite
          </a>
        </div>
      </div>
    </div>
  );
}
