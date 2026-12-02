import { BrowserRouter } from "react-router-dom";

import AppRouter from "./router";
import Header from "./components/Header"

function App() {
    return(
        <BrowserRouter>
            <Header />
            <main>
                <AppRouter />
            </main>
        </BrowserRouter>
    );
}

export default App;