import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material";
import TempratureCard from "./Components/TempratureCard";
import { Suspense } from "react";

const themes = createTheme({
  typography: {
    fontFamily: "Tajawal",
  },
});

function App() {
  return (
    <div className="App">
      <Suspense fallback={<img src="public\start.png" alt="loading"/>} >
        <ThemeProvider theme={themes}>
          <TempratureCard />
        </ThemeProvider>
      </Suspense>
    </div>
  );
}

export default App;
