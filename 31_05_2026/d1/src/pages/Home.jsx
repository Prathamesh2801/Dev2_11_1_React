import React from "react";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <div className="w-full p-4 bg-indigo-200 space-y-10">
      <Hero
        title="Discover Hidden Destinations Around The World"
        description="From breathtaking mountains to crystal clear beaches, explore unforgettable locations and create memories that last forever."
        buttonText="Explore Destinations"
        image="https://cdn.pixabay.com/photo/2018/05/09/01/00/greece-3384386_1280.jpg"
      />

      <Hero
        title="Adventure Begins Beyond Your Comfort Zone"
        description="Experience thrilling adventures, cultural journeys, and exciting travel stories waiting to be written."
        buttonText="Start Adventure"
        image="https://cdn.pixabay.com/photo/2022/11/05/19/56/bachalpsee-7572681_1280.jpg"
        reverse={true}
      />

      <Hero
        title="Travel Smarter, Travel Better"
        description="Get expert travel guidance, budget-friendly plans, and personalized experiences for every destination."
        buttonText="Plan Your Journey"
        image="https://cdn.pixabay.com/photo/2024/11/17/04/52/chilli-9202873_1280.jpg"
      />
    </div>
  );
}
