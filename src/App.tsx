import { article, div } from "motion/react-client";
import Sidebar from "./components/commons/sidebar/Sidebar";
import CardsLogs from "./components/commons/cards/CardsLogs";
import Header from "./components/commons/header/Header";
import ActivityLogs from "./components/commons/activities/ActivityLogs";
import TiketsStatus from "./components/commons/activities/TiketsStatus";
import QuickActions from "./components/commons/QuickActions";




const App = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <CardsLogs />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <ActivityLogs />
            <TiketsStatus/>
          </div>
          <QuickActions/>
          
        </main>



      </div>
    </div>

  )


};

export default App;
