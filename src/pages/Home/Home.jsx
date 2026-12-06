import "./Home.css";

import Intro from "./components/Intro/Intro";
import Categories from "./components/Categories/Categories";
import HookCard from "./components/HookCard/HookCard";

export default function Home() {
  return (
    <div className="home">
      <Intro />
      <Categories />
      <HookCard />
    </div>
  );
}
