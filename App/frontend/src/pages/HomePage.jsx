//Citation for the following HomePage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import ResetButton from "../components/Buttons/ResetButton";
import { Box, Heading, Image } from '@chakra-ui/react';

function HomePage() {
  return (
    <Box textAlign="center" py={10}>
      <Heading as="h1" size="xl" mb={10}>
        Lethal Database
      </Heading>
      <Image
        src="/lethal-company-lethal-company-dance.gif"
        alt="Lethal Company Dancing GIF"
        
        mb={5}
        mx="auto"
      />
      <Box>
        <ResetButton /> {/*Display ResetButton component used to reset database */}
      </Box>
    </Box>
  );
}

export default HomePage;