//Citation for the following Navbar file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Link as RouterLink} from "react-router-dom";
import { Box, Flex, Heading, Image, Link as ChakraLink } from "@chakra-ui/react";

const Navbar = () => {
  return (
    <Box as="header" py={5} px={10} position="fixed" top={0} left={0} right={0} >
      <Flex align="center" justify="space-between">
        <ChakraLink as={RouterLink} to="/">
          <Image src="/lethal-company-steamdb.png" alt="Lethal Company Icon" boxSize="50px" />
        </ChakraLink>
        <Box mr={1025}> 
          <Heading as="h1" size="lg">Lethal Database</Heading>
        </Box>
      </Flex>
      <Flex as="nav" gap={4}>
        <ChakraLink as={RouterLink} to="/">Home</ChakraLink>

        <ChakraLink as={RouterLink} to="/employees">Employees</ChakraLink>

        <ChakraLink as={RouterLink} to="/monsters">Monsters</ChakraLink>

        <ChakraLink as={RouterLink} to="/lootitems">Loot Items</ChakraLink>

        <ChakraLink as={RouterLink} to="/moons">Moons</ChakraLink>

        <ChakraLink as={RouterLink} to="/trips">Trips</ChakraLink>

        <ChakraLink as={RouterLink} to="/tripshasmonsters">TripsHasMonsters</ChakraLink>

        <ChakraLink as={RouterLink} to="/tripshaslootitems">TripsHasLootItems</ChakraLink>

      </Flex>
    </Box>
  );
};

export default Navbar;