//Citation for the following Navbar file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Link as RouterLink} from "react-router-dom";
import { Box, Button, Flex, Heading, Image, Link as ChakraLink } from "@chakra-ui/react";

const Navbar = () => {
  return (
    <Box as="header" py={5} px={10} position="fixed" top={0} left={0} right={0}>
      <Flex align="center" justify="space-between">
        <ChakraLink as={RouterLink} to="/">
          <Image src="/lethal-company-steamdb.png" alt="Lethal Company Icon" boxSize="50px" />
        </ChakraLink>
        <Box mr={1025}> 
          <Heading as="h1" size="lg">Lethal Database</Heading>
        </Box>
      </Flex>
      <Flex as="nav" gap={4} my={5}>
        <Button as={RouterLink} to="/" bg="gray" variant="solid" borderRadius="0">Home</Button>

        <Button as={RouterLink} to="/employees" bg="gray" variant="solid" borderRadius="0">Employees</Button>

        <Button as={RouterLink} to="/monsters" bg="gray" variant="solid" borderRadius="0">Monsters</Button>

        <Button as={RouterLink} to="/lootitems" bg="gray" variant="solid" borderRadius="0">Loot Items</Button>

        <Button as={RouterLink} to="/moons" bg="gray" variant="solid" borderRadius="0">Moons</Button>

        <Button as={RouterLink} to="/trips" bg="gray" variant="solid" borderRadius="0">Trips</Button>

        <Button as={RouterLink} to="/tripshasmonsters" bg="gray" variant="solid" borderRadius="0">TripsHasMonsters</Button>

        <Button as={RouterLink} to="/tripshaslootitems"bg="gray" variant="solid" borderRadius="0" >TripsHasLootItems</Button>

      </Flex>
    </Box>
  );
};

export default Navbar;