//Citation for the following HomePage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

//Lethal Company Dancing Employee GIF on Home Page for src="/lethal-company-lethal-company-dance.gif" alt="Lethal Company Dancing GIF" taken from:
//Source URL: https://tenor.com/view/lethal-company-lethal-company-dance-transparent-gif-1884502904526256121

import ResetButton from "../components/Buttons/ResetButton";
import { Box, Heading, Image, Text } from '@chakra-ui/react';

function HomePage() {
  return (
    <Box textAlign="center" py={10}>
      <Heading as="h1" size="xl" mb={10}>
        Home Page
      </Heading>
      <Box display="flex" alignItems="center" justifyContent="center" mb={5} mx="auto" maxW='1000px'>
        <Image
          src="/lethal-company-lethal-company-dance.gif"
          alt="Lethal Company Dancing GIF"
          mb={5}
          mx="auto"
        />
        <Box textAlign="left">
          <Text>Welcome to The Company, an intergalactic scrap-collecting organization as featured in the popular game Lethal Company. We operate across 12 hazardous moons, with 100 brave employees venturing out daily to gather precious scrap for us to sell. To enhance our operational efficiency, we created a new database solution to meticulously track our employees' trips, performance, and encounters in the field.</Text>
          <Box mb={5}></Box>
          <Text>Our previous system only measured success by the pile of scrap returned, but this new database provides comprehensive insights into each trip. It includes detailed records of the locations visited, loot collected, and monsters encountered. With approximately 50 different possible loot items and 20 different possible monsters, our database will help us identify the strengths and areas for improvement among our employees, as well as better prepare for the challenges each moon presents.</Text>
          <Box mb={5}></Box>
          <Text>Created by: Fadi Othman and Emily Huntley</Text>
          </Box>
      </Box>

      <Box>
        <ResetButton /> {/*Display ResetButton component used to reset database */}
      </Box>
    </Box>
  );
}

export default HomePage;