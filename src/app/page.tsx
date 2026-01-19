import Search from "./components/Search";



export default function Home() {
  return (
    <div className=" text-black h-screen font-sans bg-gray-200">
      <div className="main-wrapper">
        <div className="head-text text-center p-16 text-4xl font-bold ">
          Git Repositories Explorer
      
        </div>
        <Search/>
      </div>
    </div>
  );
}
