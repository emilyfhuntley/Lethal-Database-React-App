//Citation for the following HomePage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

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