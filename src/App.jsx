// components
import Header from "./components/Header";
import MainReading from "./components/MainReading";
import MoreReading from "./components/MoreReading";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <MainReading />
        <MoreReading />
      </main>
      <Footer />
    </>
  );
}

export default App;
