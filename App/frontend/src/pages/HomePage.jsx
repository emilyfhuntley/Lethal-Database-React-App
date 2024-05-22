import ResetButton from "../components/Buttons/ResetButton";

function HomePage() {
  return (
      <div>
          <h1>Lethal Database</h1>
          <img src="/lethal-company-lethal-company-dance.gif" alt="Lethal Company Dancing GIF" />
          <div>
          <ResetButton /> {/*Display ResetButton component used to reset database */}
          </div>
      </div>
      
  );
};

export default HomePage;