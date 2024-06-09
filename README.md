# CS 340: Lethal Database

## Table of Contents
1. [Contributions and Citations](#contributions-and-citations)
2. [Project Description](#project-description)
3. [Technologies Used](#technologies-used)
4. [Getting Started](#getting-started)
6. [Usage](#usage)
7. [Code Structure](#structure)
8. [Entity Relationship Diagram](#entity-relationship-diagram)
9. [Database Schema](#database-schema)

## Contributions and Citations

This guide was developed by [Fadi Othman](https://github.com/fadiothman22) and
[Emily Huntley](https://github.com/emilyfhuntley) for the completion of the
final project in Oregon State University's CS340: Introduction to Databases
class. The source code was provided as part of the [React Starter
App](https://github.com/osu-cs340-ecampus/react-starter-app) code. The basic
layout of the website, tables for viewing, add forms, edit forms, deleting
entries, backend controller logic, file structure and more was based on and
adapted to fit our database schema.

The data manipulation aspects were based on and adapted from the examples
provided in the course materials, specifically the
bsg_sample_data_manipulation_queries.sql file for [step
3](https://canvas.oregonstate.edu/courses/1958399/assignments/9589658).

The major themes of this database are inspired by the video game [Lethal Company
by Zeekerss](https://store.steampowered.com/app/1966720/Lethal_Company/),
in the current version as of 5/8/2024.
Select sample data for the was based on the real game content, which is
summarized in fan-made wikis for
[Loot Items](https://lethal-company.fandom.com/wiki/Scrap) and
[Monsters](https://lethal-company.fandom.com/wiki/Bestiary).

Several pre-built, customizable [Chakra UI components](https://v2.chakra-ui.com/docs/components) were used in the frontend of this site. These components include, but are not limited to, tables, checkboxes, form controls, buttons, etc. Additionally, the method for updating placeholder text color was adapted from [this discussion on github](https://github.com/chakra-ui/chakra-ui/discussions/3110#discussioncomment-297903). 

#### Other Miscellaneous Citations:
- [Iterating over list of javascript
  objects](https://www.geeksforgeeks.org/how-to-iterate-over-a-javascript-object/)
- [React buttons](https://www.robinwieruch.de/react-button/), such as the
  ResetButton
- Use of .map() and .filter() functions in this file were inspired and adapted
  from [this
  writeup](https://medium.com/poka-techblog/simplify-your-javascript-use-map-reduce-and-filter-bd02c593cc2d)
  by Etienne Talbot
- Implementation and handling of checkboxes was partially inspired by
  [Dev.to](https://dev.to/collegewap/how-to-work-with-checkboxes-in-react-44bc)
  and
  [freeCodeCamp](https://www.freecodecamp.org/news/how-to-work-with-multiple-checkboxes-in-react/)
- Finding existing index of an item in the loot items array was inspired by 
  [this example](https://stackoverflow.com/a/38364482)
- Removing previously checked items contained in state arrays for
  handleLootItemsSelect and handleMonstersSelect is inspired by [this
  discussion](https://stackoverflow.com/questions/61986464/react-checkbox-if-checked-add-value-to-array/61986943#61986943)
- [CSS Color Filter for Date Calendar Symbol](
  https://stackoverflow.com/a/62162805)
- Background and repeating linear gradient intended to mimic old-school
  monitors, adapted from this [CSS Tricks post](https://css-tricks.com/old-timey-terminal-styling) written by Chris Coyier
- Lethal Company Dancing Employee GIF on Home Page was taken from the following URL: https://tenor.com/view/lethal-company-lethal-company-dance-transparent-gif-1884502904526256121
- Lethal Company Icon used for NavBar and Favicon for website was taken from the following URL: https://www.steamgriddb.com/icon/48097


## Project Description
This project is based on the popular video game, Lethal Company. This project implements a relational database for a website that is able to perform CRUD operations on various entities contained within the database schema outlined below. The database will contain information on each employee and their completed trips, including the location visited, collected loot, and monsters encountered. On each trip an employee can collect an unlimited amount of loot (or none at all) and interact with an unlimited number of monsters (or none at all).
The purpose of this website is for the company to be able to view data such as
known employees, monsters, moons,  and loot items. When a trip has been
completed, the company will be able to view the employee who went on the trip,
the moon visited, and the monsters and loot items found during that trip if any.

## Technologies Used

- Frontend: React and Chakra UI
- Backend: Node.js and Express
- Database: MariaDB


## Getting Started

### Backend .env
To set up the backend .env file, navigate to the root of the Backend folder and
create a .env file. Within the .env file, add the following lines of code and
replace with your information:
```python
DB_HOST="classmysql.engr.oregonstate.edu"   # replace with your host
DB_USER="database_username"              	  # replace with your username
DB_DATABASE="database_name"           	     # replace with your database name
DB_PASSWORD="password"                      # replace with your password
PORT= 12345                         # Set a port number the backend will run on
```
 
### Frontend .env
To set up the frontend .env file, navigate to the root of the frontend folder
and create a .env file. Within the .env file, add the following lines of code
and replace with your information:
```python
# This is the port used for your vite development server with `npm start`
VITE_PORT=18924  # Set a port number between, this should NOT be the same as the API port.
# This is the port used in the /frontend/reactServer.js to host your '/dist' build folder after running 'npm build', change this to your liking.
REACT_SERVER_PORT=12345 # This is the port used in the /frontend/reactServer.js to host your '/dist' build folder
# This is the url that points to your 'backend/server.js' and you must change the flip number and port to match what you set up there.
# This url is where your SQL server code recieves and sends CRUD operations.
VITE_API_URL='http://classwork.engr.oregonstate.edu:<backendportnumber>/api/'  # Change this url to match your backend express api url and port.
```
 
### Installations 
- The following are required to be installed on your machine prior to running:
   - Node.js: Required to run the backend server.
   - MariaDB: Required to manage the database.

For Backend installation within the React App, please use the following bash
commands from the root of the Lethal-Database-React-App folder:
```sh
cd App/backend
npm install
```
 
Similarly for Frontend installation, use the following bash commands from the
root of the Lethal-Database-React-App folder:
```sh
cd App/frontend
npm install
```

### Start the App
To start the backend server, use the following bash commands from the root of
the Lethal-Database-React-App folder:
```sh
cd App/backend
npm start
```
 
To start the frontend server so that it is accessible at the port of your
choice, use the following bash commands from the root of the Lethal-Database-React-App folder:
```sh
cd App/frontend
npm start -- --host
```

## Usage
The website should be straightforward to use. The user can interact with the
tables on each page of the site to perform CRUD activities on all different
entities within the database.

On the Home Page, there is a button labeled “Reset Database”. This button can be
used to revert each table in the database to a defined default state. The
default queries used to reset the database can be viewed and modified from
```App/backend/controllers/resetController.js```. 

The remaining pages on this website are used to implement the CRUD operations of the database. Each webpage (located within the navigation bar), contains individual tables from the database. The following pages for their respective table are provided:
1. Employees
2. Monsters
3. Loot Items
4. Moons
5. Trips
6. Monster Encounters (TripsHasMonsters)
7. Collected Loot (TripsHasLootItems)

### Home Page
![Home Page](images-readme/Home.png)
- Use the button on the bottom to reset the database.
- Use the navigation bar to move to the page of your choice.

### Basic Table Interactions
![Employees Page](images-readme/Employees.png)

- **Read**: To read the data from  a table, please navigate to the respective page.
  Within the page, you’ll find a table that reads what is stored in the database
  in separate rows for that entity.

![Employees Read](images-readme/Employees_Read.png)

- **Create**: To create an entry into this database for the Employees, Monsters,
  Loot Items, Moons, or Trips tables, simply click the add button located above
  the table, and fill in the required fields, and then click the Create button
  at the bottom of the add form that is automatically opened up.

![Employees Add Button](images-readme/Employees_Add_Button.png)
![Employees Add](images-readme/Employees_Add.png)

- **Update**: To edit an entry, simply click the pencil symbol under the edit column
  for the row you wish to edit. Previously existing data if any is prefilled
  upon opening the edit form.

![Employees Edit Button](images-readme/Employees_Edit_Button.png)
![Employees Update](images-readme/Employees_Update.png)

- **Delete**: To delete an entry, click the trash can symbol under the delete column
  for the row you wish to delete. 

![Employees Delete Button](images-readme/Employees_Delete_Button.png)

### Intersection Tables
Please note, that the intersection table pages "Monsters Encountered" and "Loot
Collected" for TripsHasMonsters and TripsHasLootItems, respectively, only
feature read functionality. To create, update or delete entries in these two
tables, please use the Trips page for these operations. For loot items and
monsters, there are checkboxes featured on the Trips creation/update forms that
will automatically insert, update, or delete entries depending on which
checkboxes are selected or unselected.

![Trips Update](images-readme/Trips_Update.png)

Note how the information for the trip on 2/21/2019 to Assurance matches between
the form above and the intersection tables below.

![Loot Colleted](images-readme/TripsHasLoot.png)
![Monsters Encountered](images-readme/TripsHasMonsters.png)

## Code Structure

### Frontend
Most of the code for the frontend can be found by navigation to the src folder –
```App/frontend/src``` 
From the SRC folder, you can find folders for components and pages, as well as
the main app files.
- **Pages**: The individual web page files can be found in the pages folder.
- **Components**: The component files are located within the components folder.
- **NavBar**: The navigational bar at the top of the webpage can be found within
  the navbar folder and the NavBar component located within.
- **Entity-Specific Components**: Each database entity has its own folder for
  components. Components in the database entity named folders will contain
  components for the create page, the read table page, a separate component to
  render the rows of the read table and a component for the update page as shown
  below. This layout will be consistent for each of the named entities –
  Employees, LootItems, Monsters, Moons, Trips, TripsHasLootItems,
  TripsHasMonsters. 
- **Reset Button**: For the reset database button on the home page, the reusable
  component can be found in the Buttons folder under the ResetButton component.
- **Search Bar**: The search bar on the Trips page is located as a component within
  the SearchBar folder, component file named SearchBar.
- **Dropdowns**: The Dropdowns folder contains the components that are able to
  dynamically fetch data from their respective tables in the database and
  populate them in either select dropdown menus for employees and moons, or in
  input checkboxes for monsters and loot items.

### Backend
The backend folder contains the information to be requested from the database
and sent to the frontend.
- **Database Configurations**: The database folder contains a file for
  configuring the database credentials for requests to it in the config.js file.
  The ```ddl.sql``` file contains the MySQL code needed to initialize and
  populate the database contents. The ```dml.sql``` file contains the queries
  that are used within the controller files to send queries to the database.
- **Controllers**: The controllers folder contains separate files that are used
  for the CRUD operations of each respective table. These files are where
  queries are sent to the database and the response is sent to the frontend.
- **Routes**: The routes folder contains the Express.js routing modules that
  import the respective controller and defines the routes for HTTP methods GET,
  POST, PUT and DELETE operations for the CRUD operations.

## Entity Relationship Diagram
![ERD](images-readme/Lethal_ERD.png)

## Database Schema
![Schema](images-readme/LethalDB_Schema.png)