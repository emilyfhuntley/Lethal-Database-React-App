import { extendTheme } from "@chakra-ui/react";
// import { radial } from "@chakra-ui/theme-tools";
import '@fontsource/workbench';
import '@fontsource/sixtyfour';
import '@fontsource/dotgothic16';

export const customTheme = extendTheme({
  styles: {
    global: {
      body: {
        background: "radial-gradient(#009600, black)",
        color: "#00ff00"
      },
      // fonts: {
      //   heading: `'Sixtyfour', monospace`,
      //   body: `'Sixtyfour', monospace,`
      // },
      // heading: {
      //   textShadow: 0 0 5px #C8C8C8;
      // },
      table: {
        borderCollapse: "collapse",
        width: "100%",
        margin: "1em 0",
        color: "#00ff00",
      },
      th: {
        color: "#00ff00",
        padding: "0.5em",
        border: "1px solid #555555",
      },
      td: {
        padding: "0.5em",
        border: "1px solid #555555",
      },
      'thead th': {
        backgroundColor: "#00cc00",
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
  },
  fonts: {
    heading: `'Sixtyfour', monospace`,
    body: `'DotGothic16', sans-serif`
  }
});
