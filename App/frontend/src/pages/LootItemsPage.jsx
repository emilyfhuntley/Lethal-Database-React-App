//Citation for the following LootItemsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateLootItem from "../components/LootItems/CreateLootItem";
import LootItemsTable from "../components/LootItems/LootItemsTable";
import UpdateLootItem from "../components/LootItems/UpdateLootItem";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer,} from "@chakra-ui/react";

function LootItemsPage() {
  return (
    <Box p={4}>
      <Heading as="h1" size="lg" mb={4}>Loot Items Page</Heading>
      <Flex as="nav" justify="center" mb={4}>

      <ChakraLink as={Link} to="/lootitems" mr={2}>
      Loot Items Table
        </ChakraLink>
          <ChakraLink as={Link} to="/lootitems/add" mr={2}>
          Add Loot Items
        </ChakraLink>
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
