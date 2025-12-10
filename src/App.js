import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material";
import TempratureCard from "./Components/TempratureCard";

const themes = createTheme({
  typography: {
    fontFamily: "Tajawal",
  },
});

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={themes}>
        <TempratureCard />
      </ThemeProvider>
    </div>
  );
}

export default App;
