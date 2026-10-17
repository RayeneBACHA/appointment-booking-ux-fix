
import { useState, useEffect } from "react";
import "./App.css";

function AddressForm() {
  const [address, setAddress] = useState({
    street: "",
    houseNumber: "",
    zipcode: "",
    city: "",
    country: "DE",
  });

  const [mode, setMode] = useState("buggy");
  const [showConcerns, setShowConcerns] = useState(false);
  const [triedContinue, setTriedContinue] = useState(false);

  // Check if all required fields are valid
  const isValid =
    address.street.trim() !== "" &&
    address.houseNumber.trim() !== "" &&
    /^\d{5}$/.test(address.zipcode) &&
    address.city.trim() !== "" &&
    address.country === "DE";

  // Update address whenever the user types
  function handleChange(event) {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));

    setShowConcerns(false);
    setTriedContinue(false);
  }

  // BUGGY VERSION
  // Appointment options appear only after losing focus
  function handleBlur() {
    if (mode === "buggy") {
      setShowConcerns(isValid);
    }
  }

  // FIXED VERSION
  // Works with both Enter and the Continue button
  function handleContinue(event) {
    event.preventDefault();

    setTriedContinue(true);
    setShowConcerns(isValid);
  }

  useEffect(() => {
    if (mode !== "fixed" || !isValid || showConcerns) {
      return;
    }

    const timer = setTimeout(() => {
      setShowConcerns(true);
    }, 7000);

    return () => clearTimeout(timer);
  }, [address, mode, isValid, showConcerns]);


  // Switch between buggy and fixed versions
  function switchMode(nextMode) {
    setMode(nextMode);
    setShowConcerns(false);
    setTriedContinue(false);
  }

  // Reusable input component
  function renderInput(name, label) {
    return (
      <div className={`form-group ${name}`}>
        <label htmlFor={name}>{label}*</label>

        <input
          id={name}
          name={name}
          type="text"
          value={address[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={name === "zipcode" ? 5 : undefined}
          inputMode={name === "zipcode" ? "numeric" : "text"}
          required
        />
      </div>
    );
  }

  return (
    <main className="container">

      {/* MODE SELECTION */}
      <div className="mode-switch">
        <button
          type="button"
          className={mode === "buggy" ? "active" : ""}
          onClick={() => switchMode("buggy")}
        >
          Buggy version
        </button>

        <button
          type="button"
          className={mode === "fixed" ? "active" : ""}
          onClick={() => switchMode("fixed")}
        >
          Fixed version
        </button>
      </div>

      {/* ADDRESS SECTION */}
      <section className="address-card">

        <div className="address-info">
          <h2>Ihre Adresse</h2>

          <p>
            Um Ihren Terminwunsch zu erfüllen, suchen wir für
            Sie die richtige Ansprechpartnerin oder den
            richtigen Ansprechpartner.
          </p>

          <p>
            Dafür benötigen wir Ihre Wohnadresse.
            Bitte geben Sie Ihre Wohnsitzgemeinde an.
          </p>
        </div>

        {/* FORM */}
        <form
          className="address-form"
          noValidate
          onSubmit={
            mode === "fixed"
              ? handleContinue
              : (event) => event.preventDefault()
          }
        >

          {/* STREET AND HOUSE NUMBER */}
          <div className="form-row">
            {renderInput("street", "Straße")}
            {renderInput("houseNumber", "Hausnummer")}
          </div>

          {/* ZIPCODE AND CITY */}
          <div className="form-row">
            {renderInput("zipcode", "Postleitzahl")}
            {renderInput("city", "Ort")}
          </div>

          {/* COUNTRY */}
          <div className="form-group">
            <label htmlFor="country">Land*</label>

            <select
              id="country"
              name="country"
              value={address.country}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            >
              <option value="DE">Deutschland</option>
              <option value="AT">Österreich</option>
              <option value="CH">Schweiz</option>
            </select>
          </div>

          {/* COUNTRY ERROR */}
          {address.country !== "DE" && (
            <p className="error">
              Bitte wählen Sie Deutschland.
            </p>
          )}

          {/* FIXED MODE: CONTINUE BUTTON */}
          {mode === "fixed" && (
            <>
              <button
                type="submit"
                className="continue-button"
              >
                Weiter zu „Ihr Anliegen“
              </button>

              {/* VALIDATION ERROR */}
              {triedContinue && !isValid && (
                <p className="error" role="alert">
                  Bitte überprüfen Sie Ihre Adresse.
                  Alle Felder müssen ausgefüllt sein.
                  Die Postleitzahl muss 5 Ziffern haben.
                </p>
              )}
            </>
          )}

        </form>
      </section>

      {/* APPOINTMENT OPTIONS */}
      {showConcerns && (
        <section className="concerns-card">
          <h2>Ihr Anliegen</h2>

          <p>
            Wählen Sie Ihr Anliegen für den Termin aus.
          </p>

          <div className="concern-option">
            Arbeitslos melden
          </div>

          <div className="concern-option">
            Fragen zum Arbeitslosengeld
          </div>
        </section>
      )}

    </main>
  );
}

export default function App() {
  return <AddressForm />;
}
