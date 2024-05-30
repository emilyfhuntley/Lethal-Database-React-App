//Citation for the following Navbar file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Link as RouterLink} from "react-router-dom";
<<<<<<< Updated upstream
import { Box, Flex, Heading, Image, Link as ChakraLink } from "@chakra-ui/react";

const Navbar = () => {
  return (
    <Box as="header" py={4} px={8}>
      <Flex align="center" justify="space-between">
        <ChakraLink as={RouterLink} to="/">
          <Image src="/lethal-company-steamdb.png" alt="Lethal Company Icon" boxSize="50px" />
        </ChakraLink>
        <Box mr={30}> 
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

=======
import { Box, Button, Flex, Heading, Image, Link as ChakraLink, Wrap, WrapItem} from "@chakra-ui/react";

const Navbar = () => {
  return (
    <Box as="header" py={5} px={10} textAlign="center">
      <Flex align="center" justify="center">
        <Flex align="center">
          <ChakraLink as={RouterLink} to="/" mr={4}>
            <Image src="/lethal-company-steamdb.png" alt="Lethal Company Icon" boxSize="50px" />
          </ChakraLink>
          <Box flex ="1" textAlign="center"> 
            <Heading as="h1" size="lg">Lethal Database</Heading>
          </Box>
        </Flex>
>>>>>>> Stashed changes
      </Flex>
      <Wrap justify="center" my={5}>
        <WrapItem>
        <Button as={RouterLink} to="/" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>Home</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/employees" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>Employees</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/monsters" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>Monsters</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/lootitems" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>Loot Items</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/moons" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>Moons</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/trips" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>Trips</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/tripshasmonsters" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>TripsHasMonsters</Button>
        </WrapItem>
        <WrapItem>
          <Button as={RouterLink} to="/tripshaslootitems" bg="rgba(0, 0, 0, 0.25)" color="#00FF00"  borderColor="#00FF00" variant="solid" borderRadius="0" border="dotted 2px" _hover={{ bg: "#1a1a1a" }} _active={{ bg: "#333333" }}>TripsHasLootItems</Button>
        </WrapItem>
      </Wrap>
    </Box>
  );
};

export default Navbar;
