import { HeroUIProvider } from "@heroui/react";
import "./App.css";
import { AppRouter } from "./routes/AppRouter";

function App() {
  return (
    <HeroUIProvider>
      <AppRouter />
    </HeroUIProvider>
  );
}

export default App;
