import { useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import Search from "./components/Search";
import DemoFlowbite from "./components/DemoFlowbite";
import "./App.css";

function App() {
  const [showDemo, setShowDemo] = useState(false);

  if (showDemo) {
    return (
      <div className="relative">
        <button 
          onClick={() => setShowDemo(false)}
          className="fixed bottom-4 right-4 z-50 px-4 py-2 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-colors"
        >
          Back to App
        </button>
        <DemoFlowbite />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Quản Lý Sinh Viên
          </h1>
        </div>

        <div className="space-y-8">
          <section>
            <UserForm />
          </section>
          
          <section className="bg-white shadow overflow-hidden sm:rounded-lg border border-gray-200">
            <div className="px-4 py-5 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Danh sách sinh viên
              </h3>
              <Search />
            </div>
            <div className="border-t border-gray-200">
              <UserTable />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
