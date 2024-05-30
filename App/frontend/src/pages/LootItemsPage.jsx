//Citation for the following LootItemsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateLootItem from "../components/LootItems/CreateLootItem";
import LootItemsTable from "../components/LootItems/LootItemsTable";
import UpdateLootItem from "../components/LootItems/UpdateLootItem";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer, Button} from "@chakra-ui/react";
import { useLocation } from "react-router-dom";
import { BiPlus, BiTable } from "react-icons/bi";

function LootItemsPage() {
  const location = useLocation();
  return (
    <Box p={4}>
      <Heading as="h1" size="lg" mb={4}>Loot Items Page</Heading>
      <Flex as="nav" justify="center" mb={4}>

      {(location.pathname == "/lootitems/add" || location.pathname.startsWith( "/lootitems/edit/"))  && (
        <Button as={Link} to="/lootitems" mr={2} leftIcon={<BiTable />} _hover={{ bg: "#7cfc7c" }}>
          Loot Items Table
        </Button>
      )}
      
      {location.pathname === "/lootitems" && (<Button as={Link} to="/lootitems/add" mr={2} leftIcon={<BiPlus />} _hover={{ bg: "#7cfc7c" }}>
          Add Loot Items
        </Button>
      )}
      </Flex>
      <Routes>
        <Route path="/" element={<LootItemsTable />} />
        <Route path="/add" element={<CreateLootItem />} />
        <Route path="/edit/:id" element={<UpdateLootItem />} />
      </Routes>
      </Box>
  );
}

export default LootItemsPage;
