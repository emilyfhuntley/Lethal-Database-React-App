import { extendTheme } from "@chakra-ui/react";
import '@fontsource-variable/sixtyfour';
import '@fontsource-variable/workbench';

export const customTheme = extendTheme({
  styles: {
    global: {
      body: {
        backgroundColor: "#333333",
        color: "#00ff00"
      },
      fonts: {
        heading: `'Sixtyfour Variable', monospace`,
        body: `'Sixtyfour Variable', monospace,`
      },
      table: {
        borderCollapse: "collapse",
        width: "100%",
        margin: "1em 0",
        color: "#00ff00",
      },
      th: {
        backgroundColor: "#444444",
        color: "#00ff00",
        padding: "0.5em",
        border: "1px solid #555555",
      },
      td: {
        padding: "0.5em",
        border: "1px solid #555555",
      },
      'thead th': {
        backgroundColor: "#555555",
        color: "#00ff00",
        fontWeight: "bold",
      },
      'tbody tr:nth-of-type(odd)': {
        backgroundColor: "#3b3b3b",
      },
      'tbody tr:nth-of-type(even)': {
        backgroundColor: "#2b2b2b",
      },
    },
  }
});
